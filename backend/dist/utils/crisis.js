"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.regionContacts = void 0;
exports.detectCrisis = detectCrisis;
exports.regionContacts = {
    IN: {
        hotline: '9152987821',
        description: 'National Mental Health Helpline India',
    },
    US: {
        hotline: '988',
        description: 'National Suicide Prevention Lifeline USA',
    },
    // Add more regions as needed
};
const crisisRegexPatterns = [
    /suicide/i,
    /kill myself/i,
    /end my life/i,
    /hopeless/i,
    /helpless/i,
    /depressed/i,
    /panic attack/i,
    /self[- ]harm/i,
    /cutting/i,
    /overdose/i,
];
function detectCrisis(text) {
    for (const pattern of crisisRegexPatterns) {
        if (pattern.test(text)) {
            return true;
        }
    }
    return false;
}
//# sourceMappingURL=crisis.js.map