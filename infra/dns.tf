data "aws_route53_zone" "site" {
  name         = var.domain
  private_zone = false
}

# Free TLS certificate for the apex and www, validated through DNS.
resource "aws_acm_certificate" "site" {
  domain_name               = var.domain
  subject_alternative_names = ["www.${var.domain}"]
  validation_method         = "DNS"
  key_algorithm             = "EC_secp384r1"

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_route53_record" "cert_validation" {
  for_each = {
    for o in aws_acm_certificate.site.domain_validation_options : o.domain_name => {
      name   = o.resource_record_name
      type   = o.resource_record_type
      record = o.resource_record_value
    }
  }

  zone_id         = data.aws_route53_zone.site.zone_id
  name            = each.value.name
  type            = each.value.type
  records         = [each.value.record]
  ttl             = 300
  allow_overwrite = true
}

resource "aws_acm_certificate_validation" "site" {
  certificate_arn         = aws_acm_certificate.site.arn
  validation_record_fqdns = [for r in aws_route53_record.cert_validation : r.fqdn]
}

# Apex and www both alias to CloudFront (IPv4 and IPv6). www redirects to the apex at the edge.
locals {
  alias_records = {
    apex_a    = { name = var.domain, type = "A" }
    apex_aaaa = { name = var.domain, type = "AAAA" }
    www_a     = { name = "www.${var.domain}", type = "A" }
    www_aaaa  = { name = "www.${var.domain}", type = "AAAA" }
  }
}

resource "aws_route53_record" "site" {
  for_each = local.alias_records

  zone_id = data.aws_route53_zone.site.zone_id
  name    = each.value.name
  type    = each.value.type

  alias {
    name                   = aws_cloudfront_distribution.site.domain_name
    zone_id                = aws_cloudfront_distribution.site.hosted_zone_id
    evaluate_target_health = false
  }
}
