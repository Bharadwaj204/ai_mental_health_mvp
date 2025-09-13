import OpenAI from 'openai';

const allowRealCalls = process.env.ALLOW_REAL_OPENAI_CALLS === 'true';

const openai = allowRealCalls ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
}) : null;

export async function chat(message: string): Promise<string> {
  if (!allowRealCalls) {
    return 'I am here to support you. Please seek professional help if needed.';
  }
  try {
    const response = await openai.chat.completions.create({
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
  if (!allowRealCalls) {
    return 'neutral';
  }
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
  } catch (error) {
    console.error('OpenAI classifyMood error:', error);
    return 'neutral';
  }
}

export async function embed(text: string): Promise<number[]> {
  if (!allowRealCalls) {
    return [];
  }
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: text,
    });
    return response.data[0].embedding;
  } catch (error) {
    console.error('OpenAI embed error:', error);
    return [];
  }
}

export async function whisper(audioBuffer: Buffer): Promise<string> {
  if (!allowRealCalls) {
    return 'Mock transcription.';
  }
  try {
    const response = await openai.audio.transcriptions.create({
      file: new File([audioBuffer], 'audio.wav', { type: 'audio/wav' }),
      model: 'whisper-1',
    });
    return response.text;
  } catch (error) {
    console.error('OpenAI whisper error:', error);
    return 'Transcription failed.';
  }
}
