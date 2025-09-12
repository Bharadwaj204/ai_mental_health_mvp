"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const openai_1 = require("../services/openai");
const crisis_1 = require("../utils/crisis");
const client_1 = require("@prisma/client");
const router = express_1.default.Router();
const prisma = new client_1.PrismaClient();
router.post('/', async (req, res) => {
    const { message, userId } = req.body;
    if (!message || !userId) {
        return res.status(400).json({ error: 'Message and userId required' });
    }
    if ((0, crisis_1.detectCrisis)(message)) {
        const region = 'IN'; // Default
        const contact = crisis_1.regionContacts[region];
        return res.json({
            response: `I'm concerned about what you're saying. Please contact ${contact.hotline} for immediate help. ${contact.description}`,
        });
    }
    const response = await (0, openai_1.chat)(message);
    const mood = await (0, openai_1.classifyMood)(message);
    // Save mood entry
    await prisma.moodEntry.create({
        data: { userId, mood, note: message },
    });
    res.json({ response, mood });
});
exports.default = router;
//# sourceMappingURL=chat.js.map