import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

export function createMailTransport() {
  if (!env.emailUser || !env.emailPass) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user: env.emailUser, pass: env.emailPass },
  });
}

export async function sendContactEmail({ name, email, subject, message }) {
  const transport = createMailTransport();
  if (!transport) {
    throw new Error('Email service is not configured');
  }

  await transport.sendMail({
    from: `"${name}" <${env.emailUser}>`,
    replyTo: email,
    to: env.contactReceiver,
    subject: `[Portfolio] ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
}
