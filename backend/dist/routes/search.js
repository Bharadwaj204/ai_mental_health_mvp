"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const openai_1 = require("../services/openai");
const memory_1 = require("../rag/memory");
const pinecone_1 = require("../rag/pinecone");
const client_1 = require("@prisma/client");
const router = express_1.default.Router();
const prisma = new client_1.PrismaClient();
const vectorStore = new memory_1.MemoryVectorStore();
// Initialize with resources
async function initVectorStore() {
    const resources = await prisma.resource.findMany();
    for (const res of resources) {
        const embedding = await (0, openai_1.embed)(res.description);
        vectorStore.add(res.id, embedding, res);
    }
}
initVectorStore();
router.post('/', async (req, res) => {
    const { query } = req.body;
    if (!query) {
        return res.status(400).json({ error: 'Query required' });
    }
    const queryEmbedding = await (0, openai_1.embed)(query);
    let results;
    if (process.env.PINECONE_API_KEY) {
        results = await (0, pinecone_1.queryVectors)('mental-health-resources', queryEmbedding);
    }
    else {
        results = vectorStore.search(queryEmbedding);
    }
    res.json({ results });
});
exports.default = router;
//# sourceMappingURL=search.js.map