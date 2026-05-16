const brokenProxyValue = '127.0.0.1:9';
const proxyVariables = [
  'ALL_PROXY',
  'HTTP_PROXY',
  'HTTPS_PROXY',
  'GIT_HTTP_PROXY',
  'GIT_HTTPS_PROXY',
  'all_proxy',
  'http_proxy',
  'https_proxy',
];

for (const variable of proxyVariables) {
  if (process.env[variable]?.includes(brokenProxyValue)) {
    delete process.env[variable];
  }
}
