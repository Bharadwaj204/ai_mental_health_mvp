"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const openai_1 = require("../services/openai");
const client_1 = require("@prisma/client");
const router = express_1.default.Router();
const prisma = new client_1.PrismaClient();
router.post('/', async (req, res) => {
    const { text, userId } = req.body;
    if (!text || !userId) {
        return res.status(400).json({ error: 'Text and userId required' });
    }
    const mood = await (0, openai_1.classifyMood)(text);
    // Save mood entry
    await prisma.moodEntry.create({
        data: { userId, mood, note: text },
    });
    res.json({ mood });
});
exports.default = router;
//# sourceMappingURL=analyze.js.map