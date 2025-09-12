export declare class MemoryVectorStore {
    private vectors;
    add(id: string, embedding: number[], metadata?: any): void;
    cosineSimilarity(vecA: number[], vecB: number[]): number;
    search(queryEmbedding: number[], topK?: number): {
        id: string;
        score: number;
        metadata: any;
    }[];
}
//# sourceMappingURL=memory.d.ts.map