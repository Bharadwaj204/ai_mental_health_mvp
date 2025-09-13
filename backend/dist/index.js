"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const chat_1 = __importDefault(require("./routes/chat"));
const analyze_1 = __importDefault(require("./routes/analyze"));
const search_1 = __importDefault(require("./routes/search"));
const voice_1 = __importDefault(require("./routes/voice"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);
app.use('/chat', chat_1.default);
app.use('/analyze', analyze_1.default);
app.use('/search', search_1.default);
app.use('/voice', voice_1.default);
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});
app.get('/welcome', (req, res) => {
    // Log request metadata
    const timestamp = new Date().toISOString();
    const method = req.method;
    const path = req.path;
    const userAgent = req.get('User-Agent') || 'Unknown';
    const ip = req.ip || req.connection.remoteAddress || 'Unknown';
    console.log(`[${timestamp}] ${method} ${path} - IP: ${ip} - User-Agent: ${userAgent}`);
    res.json({
        message: 'Welcome to the AI Mental Health MVP API!',
        timestamp: timestamp
    });
});
app.listen(port, () => {
    console.log(`Backend server running on http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map