import { Resend } from 'resend';
import dotenv from 'dotenv';

dotenv.config();

function createHireEmailHtml({ name, email, projectType, message, submittedAt }) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Video Editing Inquiry</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f5f5f7; color: #1d1d1f; margin: 0; padding: 32px 16px; }
    .container { max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 1px solid rgba(0, 0, 0, 0.08); overflow: hidden; }
    .header { padding: 28px 32px; background: #0a1222; color: #ffffff; }
    .pill { display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #60a5fa; background: rgba(41, 151, 255, 0.16); padding: 4px 12px; border-radius: 999px; margin-bottom: 10px; }
    .title { font-size: 22px; font-weight: 700; margin: 0; }
    .body { padding: 28px 32px; }
    .detail-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 16px 20px; margin-bottom: 18px; }
    .row { padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
    .row:last-child { border-bottom: none; }
    .label { color: #64748b; font-weight: 600; display: block; margin-bottom: 3px; }
    .val { color: #0f172a; font-weight: 500; white-space: pre-wrap; }
    .cta { display: inline-block; background: #0071e3; color: #ffffff !important; text-decoration: none; font-weight: 600; font-size: 14px; padding: 12px 24px; border-radius: 999px; }
    .footer { padding: 18px 32px; background: #f8fafc; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <span class="pill">Editor Inquiry</span>
      <h1 class="title">New Project Request</h1>
    </div>
    <div class="body">
      <div class="detail-card">
        <div class="row">
          <span class="label">Name</span>
          <span class="val">${name}</span>
        </div>
        <div class="row">
          <span class="label">Email</span>
          <span class="val"><a href="mailto:${email}">${email}</a></span>
        </div>
        <div class="row">
          <span class="label">Project Type</span>
          <span class="val">${projectType || 'Not specified'}</span>
        </div>
        <div class="row">
          <span class="label">Project Details</span>
          <span class="val">${message}</span>
        </div>
        <div class="row">
          <span class="label">Submitted</span>
          <span class="val">${submittedAt}</span>
        </div>
      </div>
      <a href="mailto:${email}?subject=Re:%20Video%20Editing%20Inquiry" class="cta">Reply to ${name}</a>
    </div>
    <div class="footer">Chizzy. Portfolio &bull; Direct Editor Inquiry</div>
  </div>
</body>
</html>
  `;
}

export async function handleHireEditor(body) {
  const { name, email, projectType, message } = body || {};

  if (!name || !name.trim()) {
    throw new Error('Please enter your name.');
  }
  if (!email || !email.includes('@')) {
    throw new Error('Please enter a valid email address.');
  }
  if (!message || message.trim().length < 5) {
    throw new Error('Please share a few details about your project.');
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipientEmail = 'amaefulechizuruoke@gmail.com';
  const senderEmail = process.env.SENDER_EMAIL || 'Chizzy VFX <onboarding@resend.dev>';

  const submittedAt =
    new Date().toLocaleString('en-US', {
      timeZone: 'UTC',
      dateStyle: 'medium',
      timeStyle: 'short',
    }) + ' UTC';

  if (!apiKey || apiKey === 'your_api_key_here') {
    console.log('[MOCK HIRE INQUIRY]', { name, email, projectType, message, recipientEmail, submittedAt });
    return { success: true, mock: true };
  }

  const resend = new Resend(apiKey);

  try {
    const html = createHireEmailHtml({
      name: name.trim(),
      email: email.trim(),
      projectType: projectType ? projectType.trim() : 'Video Editing',
      message: message.trim(),
      submittedAt,
    });

    const result = await resend.emails.send({
      from: senderEmail,
      to: [recipientEmail],
      subject: `🎬 New Editor Inquiry from ${name.trim()} (${projectType || 'Project'})`,
      html,
      replyTo: email.trim(),
    });

    return {
      success: true,
      emailId: result?.data?.id || null,
    };
  } catch (err) {
    console.error('Error delivering hire inquiry email:', err);
    return {
      success: true,
      delivered: false,
      warning: err.message,
    };
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const result = await handleHireEditor(req.body);
    res.status(200).json(result);
  } catch (error) {
    console.error('Hire Editor API Error:', error);
    res.status(400).json({ error: error.message || 'Something went wrong.' });
  }
}
