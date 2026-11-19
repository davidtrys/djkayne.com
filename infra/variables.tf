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

# GitHub's OIDC subject carries immutable IDs (repo:owner@ownerId/name@repoId:...),
# so a renamed or re-created repo with the same name can't deploy.
# Look them up with: gh api repos/<owner>/<name> --jq '{owner_id: .owner.id, repo_id: .id}'
variable "github_owner_id" {
  description = "Numeric GitHub ID of the repo owner."
  type        = number
  default     = 124215989
}

variable "github_repo_id" {
  description = "Numeric GitHub ID of the repository."
  type        = number
  default     = 1463633360
}

variable "deploy_branch" {
  description = "Only this branch can deploy. Enforced in IAM through the ref in the OIDC subject."
  type        = string
  default     = "main"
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
