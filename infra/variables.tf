variable "domain" {
  description = "Apex domain. Its Route 53 hosted zone must already exist."
  type        = string
  default     = "djkayne.com"
}

variable "github_repo" {
  description = "GitHub repository allowed to deploy, as owner/name."
  type        = string
  default     = "davidtrys/djkayne.com"
}

variable "deploy_environment" {
  description = "GitHub environment the deploy job runs in. Its deployment branch policy limits it to main."
  type        = string
  default     = "production"
}

variable "create_github_oidc_provider" {
  description = "Set to false if this AWS account already has the GitHub Actions OIDC provider."
  type        = bool
  default     = true
}
