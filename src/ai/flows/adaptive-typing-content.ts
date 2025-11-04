'use server';

/**
 * @fileOverview Adapts the typing content difficulty based on the user's performance.
 *
 * - adaptTypingContent - A function that adjusts the typing content.
 * - AdaptTypingContentInput - The input type for the adaptTypingContent function.
 * - AdaptTypingContentOutput - The return type for the adaptTypingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptTypingContentInputSchema = z.object({
  userPerformance: z
    .number()
    .describe(
      'The user performance score, calculated from WPM and accuracy, higher score means better performance.'
    ),
  currentContent: z.string().describe('The current typing content being used.'),
});
export type AdaptTypingContentInput = z.infer<typeof AdaptTypingContentInputSchema>;

const AdaptTypingContentOutputSchema = z.object({
  adaptedContent: z
    .string()
    .describe(
      'The adapted typing content, which could be more complex or simpler than the current content depending on user performance.'
    ),
});
export type AdaptTypingContentOutput = z.infer<typeof AdaptTypingContentOutputSchema>;

export async function adaptTypingContent(input: AdaptTypingContentInput): Promise<AdaptTypingContentOutput> {
  return adaptTypingContentFlow(input);
}

const adaptTypingContentPrompt = ai.definePrompt({
  name: 'adaptTypingContentPrompt',
  input: {schema: AdaptTypingContentInputSchema},
  output: {schema: AdaptTypingContentOutputSchema},
  prompt: `You are an AI typing content adapter that adjusts the complexity of typing content based on user performance.

  The user's performance score is: {{{userPerformance}}}.
  The current typing content is: {{{currentContent}}}.

  Based on the user's performance, provide adapted typing content that is either more challenging or less challenging to improve their skills.  If the user's performance is above 70, provide content that is more difficult and complex. If the user's performance is below 40, provide content that is significantly simpler.  If the performance is between 40 and 70, adjust the complexity slightly, but maintain the topic of the content.

  Consider topics from movies, books, or well-known articles. Be creative and engaging.
  `,
});

const adaptTypingContentFlow = ai.defineFlow(
  {
    name: 'adaptTypingContentFlow',
    inputSchema: AdaptTypingContentInputSchema,
    outputSchema: AdaptTypingContentOutputSchema,
  },
  async input => {
    const {output} = await adaptTypingContentPrompt(input);
    return output!;
  }
);
