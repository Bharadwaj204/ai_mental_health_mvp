import express, { Request, Response } from 'express';
import { embed } from '../services/openai';
import { MemoryVectorStore } from '../rag/memory';
import { queryVectors } from '../rag/pinecone';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();
const vectorStore = new MemoryVectorStore();

// Initialize with resources
async function initVectorStore() {
  const resources = await prisma.resource.findMany();
  for (const res of resources) {
    const embedding = await embed(res.description);
    vectorStore.add(res.id, embedding, res);
  }
}
initVectorStore();

router.post('/', async (req: Request, res: Response) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query required' });
  }

  const queryEmbedding = await embed(query);
  let results;

  if (process.env.PINECONE_API_KEY) {
    results = await queryVectors('mental-health-resources', queryEmbedding);
  } else {
    results = vectorStore.search(queryEmbedding);
  }

  res.json({ results });
});

export default router;
