import dotenv from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';

import { askPortfolioAssistant, validateChatBody } from './ai/chat.js';
import { corsOptions } from './cors.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '.env'), quiet: true });

const app = express();
const PORT = process.env.PORT || 3001;

// Brevo HTTPS API — required on Render free tier (SMTP ports 587/465 are blocked)
const requiredEnv = ['BREVO_API_KEY', 'OWNER_EMAIL', 'MAIL_FROM'];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);

if (missingEnv.length > 0) {
  console.warn(
    `Warning: missing env variables: ${missingEnv.join(', ')}. Contact form will not send emails until configured.`,
  );
}

app.use(cors(corsOptions));
app.use(express.json({ limit: '32kb' }));

function validateContact(body) {
  const errors = {};
  const { name, phone, email } = body ?? {};
  const messageRaw = body?.message ?? body?.comment;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters)';
  }

  if (phone != null && String(phone).trim() !== '') {
    if (typeof phone !== 'string' || phone.trim().length < 6) {
      errors.phone = 'Please enter a valid phone number';
    }
  }

  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email';
  }

  if (!messageRaw || typeof messageRaw !== 'string' || messageRaw.trim().length < 5) {
    errors.message = 'Please enter a short message (at least 5 characters)';
  }

  const data = {
    name: typeof name === 'string' ? name.trim() : '',
    phone: typeof phone === 'string' ? phone.trim() : '',
    email: typeof email === 'string' ? email.trim() : '',
    message: typeof messageRaw === 'string' ? messageRaw.trim() : '',
  };

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data,
  };
}

async function sendBrevoEmail({ to, subject, html, text, replyTo }) {
  const siteName = process.env.SITE_NAME || 'Portfolio';
  const from = process.env.MAIL_FROM;

  const payload = {
    sender: { name: siteName, email: from },
    to: [{ email: to }],
    subject,
    htmlContent: html,
    textContent: text,
  };

  if (replyTo) {
    payload.replyTo = { email: replyTo };
  }

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': process.env.BREVO_API_KEY.trim(),
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text();
    const err = new Error(`Brevo API ${res.status}: ${body}`);
    err.status = res.status;
    throw err;
  }

  return res.json();
}

app.get('/api/health', async (_req, res) => {
  const rawKey = (process.env.BREVO_API_KEY || '').trim();
  const health = {
    ok: true,
    ai: Boolean(process.env.OPENAI_API_KEY),
    mail: missingEnv.length === 0,
    // last 6 chars only — so we can verify Render has the right key without exposing it
    brevoKeyEndsWith: rawKey ? rawKey.slice(-6) : null,
    brevo: null,
  };

  if (rawKey) {
    try {
      const brevoRes = await fetch('https://api.brevo.com/v3/account', {
        headers: {
          accept: 'application/json',
          'api-key': rawKey,
        },
      });
      const body = await brevoRes.text();
      health.brevo = brevoRes.ok
        ? 'ok'
        : `error ${brevoRes.status}: ${body.slice(0, 300)}`;
    } catch (err) {
      health.brevo = `error: ${err.message}`;
    }
  } else {
    health.brevo = 'missing BREVO_API_KEY';
  }

  res.json(health);
});

app.get('/api/contact', (_req, res) => {
  res.json({
    ok: true,
    message: 'Contact API is running. Send POST with JSON: name, email, message (phone optional).',
  });
});

app.post('/api/chat', async (req, res) => {
  const validation = validateChatBody(req.body);

  if (!validation.valid) {
    return res.status(400).json({ success: false, message: validation.error });
  }

  try {
    const reply = await askPortfolioAssistant(validation.data);
    return res.json({ success: true, reply });
  } catch (err) {
    if (err.code === 'AI_NOT_CONFIGURED') {
      return res.status(503).json({
        success: false,
        message: 'AI assistant is not configured on the server.',
      });
    }

    console.error('AI chat error:', err);

    return res.status(500).json({
      success: false,
      message: 'AI assistant is temporarily unavailable. Please try again or use the contact form.',
    });
  }
});

app.post('/api/contact', async (req, res) => {
  const { valid, errors, data } = validateContact(req.body);

  if (!valid) {
    return res.status(400).json({
      success: false,
      message: 'Please check the form fields',
      errors,
    });
  }

  if (missingEnv.length > 0) {
    return res.status(503).json({
      success: false,
      message: 'Email service is not configured. Please contact the site owner directly.',
    });
  }

  const ownerEmail = process.env.OWNER_EMAIL;
  const siteName = process.env.SITE_NAME || 'Portfolio';

  const phoneLine = data.phone
    ? `<p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>`
    : '';
  const phoneListItem = data.phone
    ? `<li>Phone: ${escapeHtml(data.phone)}</li>`
    : '';

  const ownerHtml = `
    <h2>New inquiry from the website</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    ${phoneLine}
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(data.message).replace(/\n/g, '<br>')}</p>
  `;

  const userHtml = `
    <h2>Thank you for reaching out!</h2>
    <p>We received your message on «${escapeHtml(siteName)}».</p>
    <p><strong>Your details:</strong></p>
    <ul>
      <li>Name: ${escapeHtml(data.name)}</li>
      ${phoneListItem}
      <li>Email: ${escapeHtml(data.email)}</li>
    </ul>
    <p><strong>Your message:</strong></p>
    <p>${escapeHtml(data.message).replace(/\n/g, '<br>')}</p>
    <p>We will get back to you soon.</p>
  `;

  try {
    await sendBrevoEmail({
      to: ownerEmail,
      replyTo: data.email,
      subject: `[${siteName}] New inquiry from ${data.name}`,
      html: ownerHtml,
      text: stripHtml(ownerHtml),
    });

    await sendBrevoEmail({
      to: data.email,
      subject: `[${siteName}] Copy of your message`,
      html: userHtml,
      text: stripHtml(userHtml),
    });

    return res.json({
      success: true,
      message: 'Message sent. A copy will be delivered to your email.',
    });
  } catch (err) {
    console.error('Contact form error:', err.message);

    let message = 'Failed to send the message. Please try again later or contact us directly.';
    if (/authorised_ips|unrecognised IP|unrecognized IP/i.test(err.message)) {
      message =
        'Brevo blocked this server IP. Disable Authorized IPs at https://app.brevo.com/security/authorised_ips';
    } else if (err.status === 401 || /unauthorized|invalid.*key|api.?key/i.test(err.message)) {
      message =
        'Brevo rejected the API key (wrong key on Render, or Authorized IPs still enabled).';
    } else if (/sender|from|unrecognised|unrecognized/i.test(err.message)) {
      message = 'Sender email may not be verified in Brevo. Check MAIL_FROM.';
    }

    return res.status(500).json({
      success: false,
      message,
    });
  }
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, '').replace(/\s+\n/g, '\n').trim();
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});
