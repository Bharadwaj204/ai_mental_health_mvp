import { PineconeClient } from '@pinecone-database/pinecone';

let pineconeClient: PineconeClient | null = null;

export async function getPineconeClient() {
  if (!pineconeClient) {
    pineconeClient = new PineconeClient();
    await pineconeClient.init({
      apiKey: process.env.PINECONE_API_KEY || '',
      environment: process.env.PINECONE_ENVIRONMENT || 'us-west1-gcp',
    });
  }
  return pineconeClient;
}

export async function upsertVector(indexName: string, id: string, values: number[], metadata?: any) {
  const client = await getPineconeClient();
  const index = client.Index(indexName);
  await index.upsert({
    upsertRequest: {
      vectors: [{ id, values, metadata }],
    },
  });
}

export async function queryVectors(indexName: string, queryValues: number[], topK = 5) {
  const client = await getPineconeClient();
  const index = client.Index(indexName);
  const queryResponse = await index.query({
    queryRequest: {
      topK,
      vector: queryValues,
      includeMetadata: true,
    },
  });
  return queryResponse.matches || [];
}
