# Infrastructure

Terraform for djkayne.com:

- a private S3 bucket that only CloudFront can read
- a CloudFront distribution (HTTPS, HTTP/3, security headers, `www` → apex redirect, directory-index rewrite, `404.html`)
- an ACM certificate validated through Route 53
- Route 53 alias records for the apex and `www`
- an IAM role that only GitHub Actions on `davidtrys/djkayne.com`'s `main` branch can assume, allowed only to write this bucket and clear this distribution's cache

Day-to-day site edits never touch this folder. Run it once to set up, and again only when the infrastructure itself changes.

## One-time setup

You need the AWS CLI, Terraform 1.6 or newer, and an AWS sign-in with admin rights for the first run.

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

Then go to Actions → Deploy → Run workflow, or push to `main`.

### Flat-rate pricing plan

In the CloudFront console, open the distribution and choose the **Free** flat-rate pricing plan. If the console reports that a setting isn't compatible with the plan, change that setting here in Terraform rather than in the console, so the two don't drift apart.

## State

State is local (`infra/terraform.tfstate`, git-ignored). Back it up, or move it to an S3 backend so it isn't tied to one machine:

```hcl
terraform {
  backend "s3" {
    bucket       = "<a private state bucket>"
    key          = "djkayne/terraform.tfstate"
    region       = "us-east-1"
    use_lockfile = true
  }
}
```
