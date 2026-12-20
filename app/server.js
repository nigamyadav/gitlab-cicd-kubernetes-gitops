const http = require('http');

const port = process.env.PORT || 3000;
const version = process.env.APP_VERSION || '1.0.0';
const environment = process.env.ENVIRONMENT || 'onprem';

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', version, environment }));
    return;
  }
  if (req.url === '/ready') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ready: true }));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    message: 'Sample application for on-premises to AWS migration demo',
    version,
    environment
  }));
});

server.listen(port, () => {
  console.log(`Listening on port ${port}, version ${version}, environment ${environment}`);
});
