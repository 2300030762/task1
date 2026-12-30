# Day 21 - Routing Transitions and Node.js

Combines nested/dynamic React routing (`/students/:id` with `<Outlet />`) and a basic Node.js `http` server demonstrating `fs` streams, `Buffer`, and JSON responses.

## Run React App
```bash
npm install
npm run dev
```

## Run Node.js Server
```bash
node src/node-server/server.js
```
Endpoints:
- `GET http://localhost:5000/api/students` (streamed JSON file)
- `GET http://localhost:5000/api/buffer-demo`
