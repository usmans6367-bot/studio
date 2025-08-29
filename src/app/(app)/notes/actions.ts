
"use server";

import {
  curateRelevantContent,
  CurateRelevantContentInput,
} from "@/ai/flows/curate-relevant-content";
import { z } from "zod";

const inputSchema = z.object({
  blogPostUrl: z.string().url(),
  curriculum: z.string(),
});

// This is a placeholder for your approved domains.
// In a real application, this would come from a database or a configuration file.
const APPROVED_DOMAINS = ["en.wikipedia.org", "react.dev", "www.geeksforgeeks.org"];

export async function getRelevantContent(input: {
  blogPostUrl: string;
  curriculum: string;
}) {
  const parsedInput = inputSchema.safeParse(input);

  if (!parsedInput.success) {
    return { error: "Invalid input." };
  }

  const { blogPostUrl, curriculum } = parsedInput.data;
  const url = new URL(blogPostUrl);

  if (!APPROVED_DOMAINS.includes(url.hostname)) {
    return { error: `Domain not approved. Please use one of: ${APPROVED_DOMAINS.join(", ")}` };
  }

  try {
    const aiInput: CurateRelevantContentInput = {
      blogPostUrl,
      curriculum,
      approvedDomains: APPROVED_DOMAINS,
    };
    
    const result = await curateRelevantContent(aiInput);
    
    return { content: result.relevantContent };
  } catch (error) {
    console.error("Error in getRelevantContent action:", error);
    return { error: "Failed to curate content due to a server error." };
  }
}
