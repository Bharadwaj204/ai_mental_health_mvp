import { PineconeClient } from '@pinecone-database/pinecone';
export declare function getPineconeClient(): Promise<PineconeClient>;
export declare function upsertVector(indexName: string, id: string, values: number[], metadata?: any): Promise<void>;
export declare function queryVectors(indexName: string, queryValues: number[], topK?: number): Promise<import("@pinecone-database/pinecone").ScoredVector[]>;
//# sourceMappingURL=pinecone.d.ts.map