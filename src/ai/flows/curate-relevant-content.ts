
'use server';

/**
 * @fileOverview A flow that curates relevant content from a blog post based on a given curriculum.
 *
 * - curateRelevantContent - A function that handles the content curation process.
 * - CurateRelevantContentInput - The input type for the curateRelevantContent function.
 * - CurateRelevantContentOutput - The return type for the curateRelevantContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CurateRelevantContentInputSchema = z.object({
  blogPostUrl: z
    .string()
    .url()
    .describe('URL of the blog post to curate content from.'),
  curriculum: z.string().describe('The curriculum to find relevant content for.'),
  approvedDomains: z.array(z.string()).describe('List of approved domains to pull content from'),
});
export type CurateRelevantContentInput = z.infer<typeof CurateRelevantContentInputSchema>;

const CurateRelevantContentOutputSchema = z.object({
  relevantContent: z
    .array(z.string())
    .describe('Array of relevant text or code snippets from the blog post.'),
});
export type CurateRelevantContentOutput = z.infer<typeof CurateRelevantContentOutputSchema>;

export async function curateRelevantContent(
  input: CurateRelevantContentInput
): Promise<CurateRelevantContentOutput> {
  return curateRelevantContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'curateRelevantContentPrompt',
  input: {schema: CurateRelevantContentInputSchema},
  output: {schema: CurateRelevantContentOutputSchema},
  prompt: `You are an expert curator of educational content.

You will receive a blog post URL and a curriculum.
Your task is to identify and extract text or code snippets from the blog post that are highly relevant to the curriculum.

Make sure the blog post URL is from one of the approved domains: {{approvedDomains}}.
If the blog post URL is not from one of the approved domains, return an empty array.

Curriculum: {{{curriculum}}}
Blog Post URL: {{{blogPostUrl}}}

Return only the relevant content snippets.

{{#each relevantContent}}
  - {{{this}}}
{{/each}}`,
});

const curateRelevantContentFlow = ai.defineFlow(
  {
    name: 'curateRelevantContentFlow',
    inputSchema: CurateRelevantContentInputSchema,
    outputSchema: CurateRelevantContentOutputSchema,
  },
  async input => {
    // Fetch the content of the blog post
    try {
      const response = await fetch(input.blogPostUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch blog post: ${response.status} ${response.statusText}`);
      }
      const htmlContent = await response.text();

      // Use a simple regex to extract the text content from the HTML.
      // This is not perfect, but it's a quick way to get the text.
      const textContent = htmlContent.replace(/<[^>]*>/g, '');

      const augmentedInput = {
        ...input,
        blogPostContent: textContent,
      };
      const {output} = await prompt(augmentedInput);
      return output!;
    } catch (error: any) {
      console.error('Error fetching or processing blog post:', error);
      return {relevantContent: []};
    }
  }
);
