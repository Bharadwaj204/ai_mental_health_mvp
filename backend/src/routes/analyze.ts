import express from 'express';
import { classifyMood } from '../services/openai';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { text, userId } = req.body;
  if (!text || !userId) {
    return res.status(400).json({ error: 'Text and userId required' });
  }

  const mood = await classifyMood(text);

  // Save mood entry
  await prisma.moodEntry.create({
    data: { userId, mood, note: text },
  });

  res.json({ mood });
});

export default router;
