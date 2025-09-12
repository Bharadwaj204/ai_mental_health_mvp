"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.chat = chat;
exports.classifyMood = classifyMood;
exports.embed = embed;
exports.whisper = whisper;
const openai_1 = __importDefault(require("openai"));
const openai = new openai_1.default({
    apiKey: process.env.OPENAI_API_KEY,
});
async function chat(message) {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: message }],
            max_tokens: 150,
        });
        return response.choices[0].message.content || 'Sorry, I could not generate a response.';
    }
    catch (error) {
        console.error('OpenAI chat error:', error);
        return 'I am here to support you. Please seek professional help if needed.';
    }
}
async function classifyMood(text) {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                { role: 'system', content: 'Classify the mood from the text as happy, sad, anxious, neutral.' },
                { role: 'user', content: text },
            ],
            max_tokens: 10,
        });
        return response.choices[0].message.content || 'neutral';
    }
    catch (error) {
        console.error('OpenAI classifyMood error:', error);
        return 'neutral';
    }
}
async function embed(text) {
    try {
        const response = await openai.embeddings.create({
            model: 'text-embedding-3-small',
            input: text,
        });
        return response.data[0].embedding;
    }
    catch (error) {
        console.error('OpenAI embed error:', error);
        return [];
    }
}
async function whisper(audioBuffer) {
    try {
        const response = await openai.audio.transcriptions.create({
            file: new File([audioBuffer], 'audio.wav', { type: 'audio/wav' }),
            model: 'whisper-1',
        });
        return response.text;
    }
    catch (error) {
        console.error('OpenAI whisper error:', error);
        return 'Transcription failed.';
    }
}
//# sourceMappingURL=openai.js.map