// CloudFront Function, viewer response.
// Adds Content-Security-Policy and Permissions-Policy alongside AWS's
// Managed-SecurityHeadersPolicy (custom response headers policies aren't
// supported on CloudFront's Free flat-rate pricing plan).
function handler(event) {
  var response = event.response;
  var headers = response.headers;

  headers['content-security-policy'] = {
    value:
      "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'; connect-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'; object-src 'none'; upgrade-insecure-requests",
  };
  headers['permissions-policy'] = {
    value:
      'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
  };
  headers['x-frame-options'] = { value: 'DENY' };

  return response;
}
