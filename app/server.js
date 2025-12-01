// app/server.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

/**
 * Simulasi kerja berat CPU ~50ms
 */
function doHeavyWork() {
  const start = Date.now();
  while (Date.now() - start < 50) {
    // busy loop
    Math.sqrt(Math.random() * 1000);
  }
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/', (req, res) => {
  res.json({ message: 'Hello from resilience lab!' });
});

app.get('/work', (req, res) => {
  doHeavyWork();
  res.json({ message: 'Heavy work done', time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
