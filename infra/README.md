# Infrastructure

Terraform for djkayne.com:

- a private S3 bucket that only CloudFront can read
- a CloudFront distribution (HTTPS, HTTP/3, security headers, `www` → apex redirect, directory-index rewrite, `404.html`)
- an ACM certificate validated through Route 53
- Route 53 alias records for the apex and `www`
- an IAM role that only GitHub Actions jobs in the `production` environment of `davidtrys/djkayne.com` can assume, allowed only to write this bucket and clear this distribution's cache. The `production` environment only accepts deploys from `main`; see "Lock the environment to main" below.

Day-to-day site edits never touch this folder. Run it once to set up, and again only when the infrastructure itself changes.

## One-time setup

You need the AWS CLI, Terraform 1.10 or newer, and an AWS sign-in with admin rights for the first run.

```sh
aws configure sso            # or: aws configure (access key for an admin user)
aws sts get-caller-identity  # confirm the right account

cd infra
terraform init
terraform plan               # review what will be created
terraform apply
```

If the account already has a GitHub Actions OIDC provider, `apply` fails on `aws_iam_openid_connect_provider`. In that case, run `terraform apply -var create_github_oidc_provider=false`.

The certificate validates through DNS automatically. The first apply waits a few minutes for it, and CloudFront then takes a few more to deploy.

### Connect GitHub to AWS

Give the deploy workflow the three outputs as repository variables. They're not secrets:

```sh
gh variable set AWS_ROLE_ARN               --repo davidtrys/djkayne.com --body "$(terraform output -raw deploy_role_arn)"
gh variable set S3_BUCKET                  --repo davidtrys/djkayne.com --body "$(terraform output -raw s3_bucket)"
gh variable set CLOUDFRONT_DISTRIBUTION_ID --repo davidtrys/djkayne.com --body "$(terraform output -raw cloudfront_distribution_id)"
```

### Lock deploys to main (two layers)

The AWS role only trusts tokens whose subject is exactly `…:environment:production:ref:refs/heads/main`. GitHub only puts the branch in the subject if the repo's OIDC subject template includes it:

```sh
gh api -X PUT repos/davidtrys/djkayne.com/actions/oidc/customization/sub --input - <<'JSON'
{"use_default": false, "include_claim_keys": ["repo", "context", "ref"]}
JSON
```

As a second layer, the `production` environment itself only accepts `main`:

```sh
gh api -X PUT repos/davidtrys/djkayne.com/environments/production -F "deployment_branch_policy[protected_branches]=false" -F "deployment_branch_policy[custom_branch_policies]=true"
gh api -X POST repos/davidtrys/djkayne.com/environments/production/deployment-branch-policies -f name=main -f type=branch
```

Then go to Actions → Deploy → Run workflow, or push to `main`.

### Flat-rate pricing plan

In the CloudFront console, open the distribution and choose the **Free** flat-rate pricing plan. If the console reports that a setting isn't compatible with the plan, change that setting here in Terraform rather than in the console, so the two don't drift apart.

## State

State is stored remotely in a private, versioned S3 bucket (`djkayne-com-tfstate` in `us-east-1`) using Terraform's native S3 lockfiles (`use_lockfile = true`, no DynamoDB table required). The GitHub Actions deploy role (`djkayne-github-deploy`) intentionally has no access to the state bucket.

### Bucket prerequisites (before first `terraform init`)

The state bucket is bootstrapped outside this Terraform configuration with:

- All four S3 Block Public Access settings enabled
- Object ownership set to `BucketOwnerEnforced` (ACLs disabled)
- Bucket versioning enabled (for point-in-time state recovery)
- Default server-side encryption enabled with SSE-S3 (`AES256`)
- Bucket policy denying any request where `aws:SecureTransport` is `false`

### Setup on a new or replacement workstation

1. Sign in to AWS (`aws login` or `aws configure sso`) and confirm the account with `aws sts get-caller-identity`.
2. Run `terraform -chdir=infra init` followed by `terraform -chdir=infra plan` to confirm zero drift.

### Minimum IAM permissions for the S3 backend

For the default workspace (`key = "djkayne/terraform.tfstate"`), an operator role needs only:

- `s3:ListBucket` on `arn:aws:s3:::djkayne-com-tfstate` with condition `StringEquals` on `s3:prefix` for `["djkayne/terraform.tfstate", "djkayne/terraform.tfstate.tflock"]`
- `s3:GetObject` and `s3:PutObject` on `arn:aws:s3:::djkayne-com-tfstate/djkayne/terraform.tfstate` and `arn:aws:s3:::djkayne-com-tfstate/djkayne/terraform.tfstate.tflock`
- `s3:DeleteObject` scoped **only** to `arn:aws:s3:::djkayne-com-tfstate/djkayne/terraform.tfstate.tflock` (required to release native lockfiles; keep delete access off the state object itself)

### Recovering from a previous state version

1. List available versions:
   ```sh
   aws s3api list-object-versions --bucket djkayne-com-tfstate --prefix djkayne/terraform.tfstate
   ```
2. Download and inspect the target `VersionId` locally:
   ```sh
   aws s3api get-object --bucket djkayne-com-tfstate --key djkayne/terraform.tfstate --version-id <VERSION_ID> recovered.tfstate
   ```
3. Restore it as a new version (preserving history) with `terraform -chdir=infra state push recovered.tfstate`, verify with `terraform -chdir=infra plan`, and delete the local `recovered.tfstate` file.

### Clearing a stale lock

If a Terraform run crashes and leaves a lock behind:

1. Confirm no other `terraform` process is actively running on this or another machine.
2. Inspect the lock metadata (`ID`, `Who`, `Operation`, `Created`):
   ```sh
   aws s3 cp s3://djkayne-com-tfstate/djkayne/terraform.tfstate.tflock -
   ```
3. Only after confirming the lock is stale, release it with:
   ```sh
   terraform -chdir=infra force-unlock <LOCK_ID>
   ```
