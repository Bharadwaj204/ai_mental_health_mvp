export class MemoryVectorStore {
  private vectors: { id: string; embedding: number[]; metadata?: any }[] = [];

  add(id: string, embedding: number[], metadata?: any) {
    this.vectors.push({ id, embedding, metadata });
  }

  cosineSimilarity(vecA: number[], vecB: number[]): number {
    const dot = vecA.reduce((acc, val, i) => acc + val * vecB[i], 0);
    const magA = Math.sqrt(vecA.reduce((acc, val) => acc + val * val, 0));
    const magB = Math.sqrt(vecB.reduce((acc, val) => acc + val * val, 0));
    return dot / (magA * magB);
  }

  search(queryEmbedding: number[], topK = 5) {
    const scored = this.vectors
      .map((vec) => ({
        id: vec.id,
        score: this.cosineSimilarity(queryEmbedding, vec.embedding),
        metadata: vec.metadata,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
    return scored;
  }
}
