const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

function legalPage(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} - SimpleTask SaaS</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; line-height: 1.7; color: #0f172a; background: #f8fafc; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 28px; }
    a { color: #0f766e; text-decoration: none; margin-right: 12px; }
    a:hover { text-decoration: underline; }
    footer { margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; font-size: 14px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>${title}</h1>
    ${content}
    <footer>
      <a href="/">Home</a>
      <a href="/terms">Terms of Service</a>
      <a href="/privacy">Privacy Policy</a>
      <a href="/refunds">Refund Policy</a>
    </footer>
  </div>
</body>
</html>`;
}

app.get('/terms', (_req, res) => {
  res.send(legalPage('Terms of Service', `
    <p>By subscribing to SimpleTask SaaS, you agree to use the software for lawful business productivity purposes.</p>
    <p>Subscriptions are billed monthly and can be cancelled at any time. Contact: <a href="mailto:0555866m@gmail.com">0555866m@gmail.com</a>.</p>
  `));
});

app.get('/privacy', (_req, res) => {
  res.send(legalPage('Privacy Policy', `
    <p>We only collect your email address and account preferences to provide access to SimpleTask SaaS.</p>
    <p>Payments are securely handled by our payment provider. We do not sell your personal data.</p>
  `));
});

app.get('/refunds', (_req, res) => {
  res.send(legalPage('Refund Policy', `
    <p>You may request a full refund within 14 days of your initial purchase if you are not satisfied with the service.</p>
    <p>To request a refund, email <a href="mailto:0555866m@gmail.com">0555866m@gmail.com</a> with your order reference.</p>
  `));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
