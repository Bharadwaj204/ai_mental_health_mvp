import express from 'express';
import { chat, classifyMood } from '../services/openai';
import { detectCrisis, regionContacts } from '../utils/crisis';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { message, userId } = req.body;
  if (!message || !userId) {
    return res.status(400).json({ error: 'Message and userId required' });
  }

  if (detectCrisis(message)) {
    const region = 'IN'; // Default
    const contact = regionContacts[region];
    return res.json({
      response: `I'm concerned about what you're saying. Please contact ${contact.hotline} for immediate help. ${contact.description}`,
    });
  }

  const response = await chat(message);
  const mood = await classifyMood(message);

  // Save mood entry
  await prisma.moodEntry.create({
    data: { userId, mood, note: message },
  });

  res.json({ response, mood });
});

export default router;
