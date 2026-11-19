terraform {
  required_version = ">= 1.6"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }

  # State is local for now (infra/terraform.tfstate, git-ignored).
  # To share it across machines, move it to an S3 backend; see infra/README.md.
}

# Everything lives in us-east-1: CloudFront only accepts ACM certificates from there.
provider "aws" {
  region = "us-east-1"

  default_tags {
    tags = {
      Project   = "djkayne.com"
      ManagedBy = "terraform"
    }
  }
}
