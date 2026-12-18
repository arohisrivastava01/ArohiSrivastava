import 'dotenv/config';

export const env = {
  port: Number(process.env.PORT || 5000),
  githubUsername: process.env.GITHUB_USERNAME || 'arohisrivastava01',
  githubToken: process.env.GITHUB_TOKEN,
  geminiApiKey: process.env.GEMINI_API_KEY,
  emailUser: process.env.EMAIL_USER,
  emailPass: process.env.EMAIL_PASS,
  contactReceiver: process.env.CONTACT_RECEIVER || 'as.arohi0112@gmail.com',
};
