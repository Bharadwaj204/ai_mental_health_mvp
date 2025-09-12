"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const openai_1 = require("../services/openai");
const crypto_1 = require("../utils/crypto");
const router = express_1.default.Router();
const upload = (0, multer_1.default)({ limits: { fileSize: 25 * 1024 * 1024 } }); // 25MB
router.post('/', upload.single('audio'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'Audio file required' });
    }
    const transcription = await (0, openai_1.whisper)(req.file.buffer);
    const encryptedTranscript = (0, crypto_1.encrypt)(transcription, process.env.ENCRYPTION_KEY || 'defaultkey');
    res.json({ transcription: encryptedTranscript });
});
exports.default = router;
//# sourceMappingURL=voice.js.map