output "s3_bucket" {
  description = "GitHub repo variable S3_BUCKET."
  value       = aws_s3_bucket.site.bucket
}

output "cloudfront_distribution_id" {
  description = "GitHub repo variable CLOUDFRONT_DISTRIBUTION_ID."
  value       = aws_cloudfront_distribution.site.id
}

output "deploy_role_arn" {
  description = "GitHub repo variable AWS_ROLE_ARN."
  value       = aws_iam_role.deploy.arn
}

output "cloudfront_domain" {
  value = aws_cloudfront_distribution.site.domain_name
}
