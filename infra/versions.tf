terraform {
  required_version = ">= 1.10"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }

  backend "s3" {
    bucket       = "djkayne-com-tfstate"
    key          = "djkayne/terraform.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true
  }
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
