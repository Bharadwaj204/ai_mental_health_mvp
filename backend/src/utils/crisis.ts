export const regionContacts: Record<string, { hotline: string; description: string }> = {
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

export function detectCrisis(text: string): boolean {
  for (const pattern of crisisRegexPatterns) {
    if (pattern.test(text)) {
      return true;
    }
  }
  return false;
}
