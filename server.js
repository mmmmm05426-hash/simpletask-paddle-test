const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/pricing', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/terms', (_req, res) => {
  res.status(200).send(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Terms of Service - SimpleTask SaaS</title></head>
<body>
  <h1>Terms of Service</h1>
  <p>SimpleTask SaaS provides a lightweight cloud task and project management workspace for solo founders and small teams.</p>
  <p>Subscriptions renew monthly unless canceled prior to the next billing cycle.</p>
  <p><a href="/">Back to Home</a></p>
</body>
</html>`);
});

app.get('/privacy', (_req, res) => {
  res.status(200).send(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Privacy Policy - SimpleTask SaaS</title></head>
<body>
  <h1>Privacy Policy</h1>
  <p>SimpleTask SaaS collects only the account and billing details required to operate the service and process payments.</p>
  <p>We do not sell personal data to third parties.</p>
  <p><a href="/">Back to Home</a></p>
</body>
</html>`);
});

app.get('/refunds', (_req, res) => {
  res.status(200).send(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Refund Policy - SimpleTask SaaS</title></head>
<body>
  <h1>Refund Policy</h1>
  <p>Customers may request a refund within 14 days of initial purchase or renewal by contacting support.</p>
  <p><a href="/">Back to Home</a></p>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
