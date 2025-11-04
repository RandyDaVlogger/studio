'use server';

import { adaptTypingContent } from "@/ai/flows/adaptive-typing-content";
import type { AdaptTypingContentInput } from "@/ai/flows/adaptive-typing-content";

export async function getAdaptedContent(input: AdaptTypingContentInput): Promise<string> {
  try {
    const result = await adaptTypingContent(input);
    return result.adaptedContent;
  } catch (error) {
    console.error("Error adapting content:", error);
    // Return a default or the same content on error
    return `Error generating new content. Let's try this one again: ${input.currentContent}`;
  }
}
