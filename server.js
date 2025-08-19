const express = require('express');
const bodyParser = require('body-parser');
const { Resend } = require('resend');

const app = express();
app.use(bodyParser.json());

const resend = new Resend(process.env.RESEND_API_KEY);

app.get('/', (req, res) => {
  res.send('AI Social Manager starter is running ✅');
});

app.post('/send-test-email', async (req, res) => {
  try {
    const to = req.body.to || process.env.TEST_EMAIL;
    const from = process.env.EMAIL_FROM;
    const html = `<h1>Your posts for ${new Date().toLocaleDateString()} are ready ✅</h1>`;
    const data = await resend.emails.send({
      from,
      to,
      subject: 'Weekly Digest Test',
      html,
    });
    res.json({ ok: true, sent: to, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on ${port}`));
