resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "djkayne-site"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_function" "rewrite" {
  name    = "djkayne-rewrite"
  runtime = "cloudfront-js-2.0"
  comment = "www to apex redirect, directory index rewrite"
  publish = true
  code    = file("${path.module}/rewrite.js")
}

resource "aws_cloudfront_function" "headers" {
  name    = "djkayne-headers"
  runtime = "cloudfront-js-2.0"
  comment = "Add CSP, Permissions-Policy, and X-Frame-Options DENY"
  publish = true
  code    = file("${path.module}/headers.js")
}

# AWS managed policies, looked up by name so no IDs are hard-coded.
# (CloudFront's Free flat-rate plan does not allow custom response headers policies,
# so CSP and Permissions-Policy are injected by the viewer-response function above.)
data "aws_cloudfront_cache_policy" "optimized" {
  name = "Managed-CachingOptimized"
}

data "aws_cloudfront_response_headers_policy" "security" {
  name = "Managed-SecurityHeadersPolicy"
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  comment             = "djkayne.com"
  aliases             = [var.domain, "www.${var.domain}"]
  default_root_object = "index.html"
  http_version        = "http2and3"
  is_ipv6_enabled     = true
  price_class         = "PriceClass_All"
  web_acl_id          = "arn:aws:wafv2:us-east-1:730041517199:global/webacl/CreatedByCloudFront-6d2dc202/1bbbd83a-c314-4c86-932d-48cc00372607"

  origin {
    origin_id                = "s3-site"
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  default_cache_behavior {
    target_origin_id           = "s3-site"
    viewer_protocol_policy     = "redirect-to-https"
    allowed_methods            = ["GET", "HEAD"]
    cached_methods             = ["GET", "HEAD"]
    compress                   = true
    cache_policy_id            = data.aws_cloudfront_cache_policy.optimized.id
    response_headers_policy_id = data.aws_cloudfront_response_headers_policy.security.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.rewrite.arn
    }

    function_association {
      event_type   = "viewer-response"
      function_arn = aws_cloudfront_function.headers.arn
    }
  }

  # A private bucket answers 403 for missing keys; show the site's 404 page for both.
  custom_error_response {
    error_code            = 403
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 60
  }

  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 60
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate_validation.site.certificate_arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.3_2025"
  }
}
