import { Router } from 'express';
import { sendContactEmail } from '../services/mailService.js';

export const contactRouter = Router();

contactRouter.post('/', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body || {};
    const values = [name, email, subject, message].map((value) => typeof value === 'string' ? value.trim() : '');
    if (values.some((value) => !value)) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[1])) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    await sendContactEmail({ name: values[0], email: values[1], subject: values[2], message: values[3] });
    res.status(200).json({ message: 'Your message has been sent successfully.' });
  } catch (error) {
    next(error);
  }
});
