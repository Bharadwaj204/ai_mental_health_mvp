"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryVectorStore = void 0;
class MemoryVectorStore {
    constructor() {
        this.vectors = [];
    }
    add(id, embedding, metadata) {
        this.vectors.push({ id, embedding, metadata });
    }
    cosineSimilarity(vecA, vecB) {
        const dot = vecA.reduce((acc, val, i) => acc + val * vecB[i], 0);
        const magA = Math.sqrt(vecA.reduce((acc, val) => acc + val * val, 0));
        const magB = Math.sqrt(vecB.reduce((acc, val) => acc + val * val, 0));
        return dot / (magA * magB);
    }
    search(queryEmbedding, topK = 5) {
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
exports.MemoryVectorStore = MemoryVectorStore;
//# sourceMappingURL=memory.js.map