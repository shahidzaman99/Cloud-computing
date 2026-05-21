const express = require('express');
const os = require('os');
const app = express();
let visitors = 0;

app.get('/', (req, res) => {
  visitors++;
  res.send(`
    <html>
    <body style="font-family: Arial; padding: 40px; background: #f0f8ff;">
      <h1>Hello from Kubernetes!</h1>
      <p>Time: ${new Date().toISOString()}</p>
      <p>Container ID: ${os.hostname()}</p>
      <p>Visitors: ${visitors}</p>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', time: new Date() });
});

app.listen(3000, () => console.log('App running on port 3000'));