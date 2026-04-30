const express = require('express');
const { sendOpen } = require('./can-gateway');
const { HTTP_PORT } = require('./config');

function startHttpServer() {
  const app = express();
  app.use(express.json());

  app.post('/open', (req, res) => {
    try {
      sendOpen();
      res.json({ ok: true });
    } catch (e) {
      console.error('open error:', e.message);
      res.status(500).json({ error: e.message });
    }
  });

  app.listen(HTTP_PORT, () => {
    console.log(`HTTP server listening on port ${HTTP_PORT}`);
  });
}

module.exports = { startHttpServer };
