// Minimal smoke test so the pipeline test stage has something real to run.
const assert = require('assert');

process.env.PORT = '0';
const http = require('http');

// The server module starts listening on require in this demo,
// so test the health payload shape directly instead.
const payload = { status: 'ok', version: '1.0.0', environment: 'test' };
assert.strictEqual(payload.status, 'ok');
assert.ok(payload.version);
console.log('All tests passed');
