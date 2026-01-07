'use server';

import { generateVideoSummary, GenerateVideoSummaryInput } from '@/ai/flows/generate-video-summary';

export async function getAiSummary(input: GenerateVideoSummaryInput): Promise<{ summary: string } | { error: string }> {
  try {
    // Basic URL validation
    if (!input.videoUrl || !input.videoUrl.startsWith('http')) {
      return { error: 'Please provide a valid video URL.' };
    }
    
    const result = await generateVideoSummary(input);
    
    if (!result.summary) {
      return { error: 'Failed to generate summary. The content may not be accessible or suitable for summarization.' };
    }
    
    return { summary: result.summary };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while generating the summary.' };
  }
}
