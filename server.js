const express = require('express');
const bodyParser = require('body-parser');
const { Resend } = require('resend');

const app = express();
app.use(bodyParser.json());

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple GET route to test emails from the browser
app.get('/send-test-email', async (req, res) => {
  try {
    const to = req.query.to || process.env.TEST_EMAIL;
    const from = process.env.EMAIL_FROM;
    const html = `<h1>Your posts for ${new Date().toLocaleDateString()} are ready ✅</h1>`;

    const data = await resend.emails.send({
      from,
      to,
      subject: 'Weekly Digest Test',
      html,
    });

    res.send(`✅ Test email sent to ${to}. Check your inbox!`);
  } catch (err) {
    console.error(err);
    res.status(500).send(`❌ Failed to send: ${err.message}`);
  }
});
