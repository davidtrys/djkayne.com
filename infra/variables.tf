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

variable "deploy_branch" {
  description = "Only workflows running on this branch can assume the deploy role."
  type        = string
  default     = "main"
}

variable "create_github_oidc_provider" {
  description = "Set to false if this AWS account already has the GitHub Actions OIDC provider."
  type        = bool
  default     = true
}
