import request from 'supertest';
import express from 'express';
import chatRouter from '../routes/chat';

// Mock OpenAI
jest.mock('../services/openai', () => ({
  chat: jest.fn().mockResolvedValue('Mock response'),
  classifyMood: jest.fn().mockResolvedValue('happy'),
}));

// Mock Prisma
jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn().mockImplementation(() => ({
    moodEntry: {
      create: jest.fn().mockResolvedValue({}),
    },
  })),
}));

const app = express();
app.use(express.json());
app.use('/chat', chatRouter);

describe('/chat endpoint', () => {
  it('should return response and mood', async () => {
    const response = await request(app)
      .post('/chat')
      .send({ message: 'Hello', userId: '123' });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('response');
    expect(response.body).toHaveProperty('mood');
  });
});
