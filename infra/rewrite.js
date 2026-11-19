// CloudFront Function, viewer request.
// 1. www.djkayne.com/... -> 301 to djkayne.com/...
// 2. /projects or /projects/ -> /projects/index.html (S3 behind OAC has no directory index)
function handler(event) {
  var request = event.request;
  var host = request.headers.host ? request.headers.host.value : '';

  if (host.indexOf('www.') === 0) {
    var qs = request.querystring;
    var keys = Object.keys(qs);
    var query = keys.length
      ? '?' + keys.map(function (k) { return k + '=' + qs[k].value; }).join('&')
      : '';
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: 'https://' + host.slice(4) + request.uri + query } },
    };
  }

  var uri = request.uri;
  var lastSegment = uri.substring(uri.lastIndexOf('/') + 1);
  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
  } else if (lastSegment.indexOf('.') === -1) {
    // No file extension: treat it as a directory.
    request.uri = uri + '/index.html';
  }
  return request;
}
