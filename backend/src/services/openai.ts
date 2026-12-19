import OpenAI from 'openai';

let openai: OpenAI | null = null;

function getAllowRealCalls(): boolean {
  return process.env.ALLOW_REAL_OPENAI_CALLS === 'true';
}

function initializeOpenAI(): void {
  if (getAllowRealCalls() && process.env.OPENAI_API_KEY && !openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
}

function getOpenAI(): OpenAI {
  if (!openai) {
    throw new Error("OpenAI client not initialized. Did you set ALLOW_REAL_OPENAI_CALLS=true?");
  }
  return openai;
}

export async function chat(message: string): Promise<string> {
  const allowRealCalls = getAllowRealCalls();
  initializeOpenAI();
  if (!allowRealCalls) {
    return 'I am here to support you. Please seek professional help if needed.';
  }
  try {
    const response = await getOpenAI().chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: message }],
      max_tokens: 150,
    });
    return response.choices[0].message.content || 'Sorry, I could not generate a response.';
  } catch (error) {
    console.error('OpenAI chat error:', error);
    return 'I am here to support you. Please seek professional help if needed.';
  }
}

export async function classifyMood(text: string): Promise<string> {
  const allowRealCalls = getAllowRealCalls();
  initializeOpenAI();
  if (!allowRealCalls) {
    return 'neutral';
  }
  try {
    const response = await getOpenAI().chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Classify the mood of the following text as one of: happy, sad, angry, anxious, neutral. Respond with only the mood word.',
        },
        { role: 'user', content: text },
      ],
      max_tokens: 10,
    });
    return response.choices[0].message.content?.trim().toLowerCase() || 'neutral';
  } catch (error) {
    console.error('OpenAI classifyMood error:', error);
    return 'neutral';
  }
}

export async function embed(text: string): Promise<number[]> {
  const allowRealCalls = getAllowRealCalls();
  initializeOpenAI();
  if (!allowRealCalls) {
    return new Array(1536).fill(0); // Return zero vector for mock
  }
  try {
    const response = await getOpenAI().embeddings.create({
      model: 'text-embedding-3-small',
      input: text,
    });
    return response.data[0].embedding;
  } catch (error) {
    console.error('OpenAI embed error:', error);
    return new Array(1536).fill(0);
  }
}

export async function whisper(audioBuffer: Buffer): Promise<string> {
  const allowRealCalls = getAllowRealCalls();
  initializeOpenAI();
  if (!allowRealCalls) {
    return 'Mock transcription: Hello, how can I help you?';
  }
  try {
    // For Node.js, we need to create a readable stream from the buffer
    const { Readable } = require('stream');
    const stream = Readable.from(audioBuffer);
    stream.path = 'audio.wav'; // Mock path for OpenAI

    const response = await getOpenAI().audio.transcriptions.create({
      file: stream as any,
      model: 'whisper-1',
    });
    return response.text;
  } catch (error) {
    console.error('OpenAI whisper error:', error);
    return 'Sorry, I could not transcribe the audio.';
  }
}
