import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.join(__dirname, 'students.json');

const server = http.createServer((req, res) => {
  if (req.url === '/api/students' && req.method === 'GET') {
    const stream = fs.createReadStream(dataFile);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
      }
      res.end(JSON.stringify({ error: 'Unable to read students data' }));
    });
    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    });
    stream.pipe(res);
    return;
  }

  if (req.url === '/api/buffer-demo') {
    const buf = Buffer.from('Student Node.js API');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ text: buf.toString(), bytes: buf.length }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(5000, () => {
  console.log('Node server running at http://localhost:5000');
});
