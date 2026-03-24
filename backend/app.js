const http = require('http');

const PORT = process.env.PORT || 8080;
const MESSAGE = process.env.MESSAGE || 'Hello from Effective Mobile!';

const server = http.createServer((req, res) => {
    console.log(`[${new Date().toISOString()}] Request: ${req.method} ${req.url}`);
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(MESSAGE);
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on port ${PORT}`);
    console.log(`Message: "${MESSAGE}"`);
});