import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer from 'nodemailer';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Support Cross-Origin Requests (CORS) so Vercel can handle multiple preview links or custom domains smoothly
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // If a preflight request comes in from the browser, respond immediately with OK
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Ensure security boundaries: only HTTP POST requests are allowed to route inquiries
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required form fields (name, email, or message).' });
    }

    const smtpUser = process.env.SMTP_USER || 'lakshitdesai23@gmail.com';
    const smtpPass = process.env.SMTP_PASS || 'cmjl zifz psme oqor';

    // Create reusable transporter object using Gmail SMTP transport
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Elegant responsive HTML format
    const mailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>New Portfolio Proposal</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f8fafc;
            color: #1e293b;
            margin: 0;
            padding: 0;
          }
          .container {
            max-width: 600px;
            margin: 30px auto;
            background: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0,0,0,0.05);
            border: 1px solid #e2e8f0;
          }
          .header {
            background: linear-gradient(135deg, #059669 0%, #10b981 100%);
            padding: 30px 20px;
            text-align: center;
            color: #ffffff;
          }
          .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 800;
            letter-spacing: -0.5px;
          }
          .header p {
            margin: 5px 0 0 0;
            font-size: 13px;
            opacity: 0.9;
            font-family: monospace;
          }
          .content {
            padding: 35px 30px;
          }
          .badge {
            display: inline-block;
            background-color: #f0fdf4;
            border: 1px solid #bbf7d0;
            color: #166534;
            font-size: 11px;
            font-weight: bold;
            padding: 4px 10px;
            border-radius: 9999px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 20px;
          }
          .info-grid {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 25px;
          }
          .info-grid td {
            padding: 10px 12px;
            border-bottom: 1px solid #f1f5f9;
            font-size: 13px;
          }
          .info-grid td.label {
            font-weight: bold;
            color: #64748b;
            width: 30%;
          }
          .info-grid td.value {
            color: #0f172a;
            font-weight: 500;
          }
          .message-box {
            background-color: #f8fafc;
            border-left: 4px solid #10b981;
            padding: 15px 20px;
            border-radius: 0 8px 8px 0;
            font-size: 14px;
            line-height: 1.6;
            color: #334155;
            font-style: italic;
            margin-bottom: 30px;
          }
          .footer {
            background-color: #f1f5f9;
            padding: 20px;
            text-align: center;
            font-size: 11px;
            color: #64748b;
            border-top: 1px solid #e2e8f0;
          }
          .btn {
            display: inline-block;
            background-color: #10b981;
            color: #ffffff !important;
            text-decoration: none;
            padding: 11px 24px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 13px;
            margin-top: 5px;
            text-align: center;
            transition: background-color 0.2s;
          }
          .btn:hover {
            background-color: #059669;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>NEW PORTFOLIO INQUIRY</h1>
            <p>Workspace Hub &bull; Recruiter Gateway</p>
          </div>
          <div class="content">
            <div class="badge">Inquiry Submission</div>
            
            <table class="info-grid">
              <tr>
                <td class="label">Sender Name:</td>
                <td class="value">${name}</td>
              </tr>
              <tr>
                <td class="label">Inquiry Email:</td>
                <td class="value">${email}</td>
              </tr>
              <tr>
                <td class="label">Subject Line:</td>
                <td class="value">${subject}</td>
              </tr>
            </table>

            <div class="message-box">
              "${message.replace(/\n/g, '<br>')}"
            </div>

            <div style="text-align: center; margin-top: 25px;">
              <a href="mailto:${email}?subject=RE: ${encodeURIComponent(subject)}" class="btn">Reply Directly via Email</a>
            </div>
          </div>
          <div class="footer">
            <p>Designed for Lakshit Desai's Professional Workspaces</p>
            <p>&copy; ${new Date().getFullYear()} Lakshit. All credentials secured via Web Ledger.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send mail message to user's SMTP inbox
    await transporter.sendMail({
      from: `"${name}" <${smtpUser}>`,
      replyTo: email,
      to: smtpUser,
      subject: `[Portfolio Inquiry] ${subject} - from ${name}`,
      html: mailHTML,
      text: `New Inquiry from ${name} (${email})\nSubject: ${subject}\n\nMessage:\n${message}`,
    });

    return res.status(200).json({ success: true, message: 'Proposal emailed successfully' });
  } catch (error: any) {
    console.error('Vercel serverless SMTP error:', error);
    return res.status(500).json({ error: error.message || 'SMTP communication failure.' });
  }
}
