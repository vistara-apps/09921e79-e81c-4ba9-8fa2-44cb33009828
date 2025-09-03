import OpenAI from 'openai';

export const openai = new OpenAI({ 
  // make sure to use env variables for OPENROUTER_API_KEY or OPENAI_API_KEY
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY || '', 
  baseURL: "https://openrouter.ai/api/v1", 
  dangerouslyAllowBrowser: true, 
});

export const analyzeAudioForSamples = async (audioData: string) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an AI expert in music analysis and sample identification. Analyze the provided audio data and identify potential uncleared samples, providing recommendations for clearance.'
        },
        {
          role: 'user',
          content: `Please analyze this audio data and identify any potential samples that may require clearance: ${audioData}`
        }
      ],
      max_tokens: 1000,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Error analyzing audio:', error);
    return null;
  }
};
