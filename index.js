const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/callback', (req, res) => {
  res.send('QBO Authorization Complete. You may close this window.');
});

app.get('/disconnect', (req, res) => {
  res.send('QBO Disconnected Successfully.');
});

app.get('/', (req, res) => {
  res.send('Public Trust CPA — QBO API Gateway');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
