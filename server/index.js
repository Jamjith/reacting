/*
 GaiaMind Backend - Express + SSE (CommonJS)
*/

const express = require('express');
const cors = require('cors');
const { createServer } = require('http');
const { router: apiRouter, initSSE } = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api', apiRouter);

// SSE initialization (keeps reference to clients)
initSSE(app);

const PORT = Number(process.env.GAIA_PORT) || 5000;
const httpServer = createServer(app);
httpServer.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`GaiaMind backend listening on :${PORT}`);
});
