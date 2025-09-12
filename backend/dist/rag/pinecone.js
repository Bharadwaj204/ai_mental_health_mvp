"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPineconeClient = getPineconeClient;
exports.upsertVector = upsertVector;
exports.queryVectors = queryVectors;
const pinecone_1 = require("@pinecone-database/pinecone");
let pineconeClient = null;
async function getPineconeClient() {
    if (!pineconeClient) {
        pineconeClient = new pinecone_1.PineconeClient();
        await pineconeClient.init({
            apiKey: process.env.PINECONE_API_KEY || '',
            environment: process.env.PINECONE_ENVIRONMENT || 'us-west1-gcp',
        });
    }
    return pineconeClient;
}
async function upsertVector(indexName, id, values, metadata) {
    const client = await getPineconeClient();
    const index = client.Index(indexName);
    await index.upsert({
        upsertRequest: {
            vectors: [{ id, values, metadata }],
        },
    });
}
async function queryVectors(indexName, queryValues, topK = 5) {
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
//# sourceMappingURL=pinecone.js.map