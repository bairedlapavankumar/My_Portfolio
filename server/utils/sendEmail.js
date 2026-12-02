const nodemailer = require('nodemailer');

const getNormalizedSmtpPass = () => (process.env.SMTP_PASS || '').replace(/\s+/g, '');

const isEmailConfigured = () => {
  const { SMTP_HOST, SMTP_USER } = process.env;
  const pass = getNormalizedSmtpPass();
  return Boolean(SMTP_HOST && SMTP_USER && pass && pass !== 'your_gmail_app_password');
};

const createTransporter = () => {
  if (!isEmailConfigured()) {
    return null;
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER } = process.env;
  const pass = getNormalizedSmtpPass();

  if (SMTP_HOST === 'smtp.gmail.com') {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: SMTP_USER,
        pass,
      },
    });
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass,
    },
  });
};

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const sendContactNotification = async ({ fullName, email, subject, budget, message }) => {
  const transporter = createTransporter();
  if (!transporter) {
    console.info('[Email] SMTP credentials not configured; skipping email dispatch.');
    return { sent: false, reason: 'SMTP not configured' };
  }

  const receiver = process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER;

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background: #ffffff;">
      <div style="background: linear-gradient(135deg, #050e1a, #0f4c81); padding: 24px 28px; color: #ffffff;">
        <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #38bdf8; font-weight: 700;">New Freelance Project Inquiry</p>
        <h2 style="margin: 0; font-size: 20px; font-weight: 700;">${escapeHtml(subject)}</h2>
      </div>
      <div style="padding: 24px 28px; color: #1e293b; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #475569; width: 130px;">Client Name:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 600;">${escapeHtml(fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #475569;">Email:</td>
            <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #0284c7;">${escapeHtml(email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: 600; color: #475569;">Project Budget:</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(budget || 'Not specified')}</td>
          </tr>
        </table>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748b;">Project Details</p>
          <p style="margin: 0; white-space: pre-wrap; color: #0f172a;">${escapeHtml(message)}</p>
        </div>
      </div>
      <div style="background: #f1f5f9; padding: 14px 28px; font-size: 12px; color: #64748b;">
        Sent from your Portfolio Contact Form • Reply directly to ${escapeHtml(email)}
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Portfolio Inquiry" <${process.env.SMTP_USER}>`,
    to: receiver,
    replyTo: email,
    subject: `[Portfolio Inquiry] ${subject} — ${fullName}`,
    text: `Name: ${fullName}\nEmail: ${email}\nBudget: ${budget || 'Not specified'}\nSubject: ${subject}\n\nMessage:\n${message}`,
    html,
  });

  return { sent: true };
};

module.exports = { sendContactNotification, isEmailConfigured };
