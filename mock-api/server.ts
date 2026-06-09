/**
 * Optional mock custodian API for local manual testing.
 *
 *   npm run mock-api
 *
 * GET  http://localhost:4010/v1/accounts/:id/beneficiary
 * POST http://localhost:4010/v1/beneficiaries
 */

import { createServer } from 'node:http';

const PORT = 4010;

const fixtures: Record<string, unknown> = {
  'acct-100': {
    data: {
      holder: {
        full_name: 'Jane Doe',
        relation_code: 'SPOUSE',
        allocation_pct: 50,
        tax_id: '123-45-6789',
      },
    },
  },
  'acct-200': {
    data: {
      holder: {
        full_name: 'Alex Doe',
        relation_code: 'CHILD',
        allocation_pct: 25,
      },
    },
  },
};

createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);

  if (req.method === 'GET' && url.pathname.startsWith('/v1/accounts/')) {
    const accountId = url.pathname.split('/').at(3);
    const fixture = accountId ? fixtures[accountId] : undefined;

    if (!fixture) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'account not found' }));
      return;
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(fixture));
    return;
  }

  if (req.method === 'POST' && url.pathname === '/v1/beneficiaries') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      const payload = JSON.parse(body) as Record<string, unknown>;

      if (
        !payload.holder_name ||
        !payload.relation_code ||
        payload.allocation_pct == null
      ) {
        res.writeHead(422, { 'Content-Type': 'application/json' });
        res.end(
          JSON.stringify({
            error: 'invalid payload',
            expected: ['holder_name', 'relation_code', 'allocation_pct'],
            received: Object.keys(payload),
          }),
        );
        return;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, id: 'ben_new' }));
    });
    return;
  }

  res.writeHead(404);
  res.end();
}).listen(PORT, () => {
  console.log(`Mock custodian API listening on http://localhost:${PORT}`);
});
