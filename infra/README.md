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

State is stored remotely in a private, versioned, AES-256 encrypted S3 bucket (`djkayne-com-tfstate`, `BucketOwnerEnforced`, all public access blocked, TLS-only bucket policy) using Terraform's native S3 lockfiles (`use_lockfile = true`, no DynamoDB table required). The state bucket is bootstrapped outside this Terraform configuration so state is never tied to a single machine.
