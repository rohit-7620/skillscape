
'use server';
/**
 * @fileOverview Recommends learning resources for a given career path.
 *
 * - recommendLearningResources - A function to get learning resources.
 * - RecommendLearningResourcesInput - The input type for the function.
 * - RecommendLearningResourcesOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RecommendLearningResourcesInputSchema = z.object({
  desiredCareerPath: z.string().describe('The career path the user is interested in.'),
});
export type RecommendLearningResourcesInput = z.infer<typeof RecommendLearningResourcesInputSchema>;

const LearningResourceSchema = z.object({
    title: z.string().describe('The title of the learning resource.'),
    provider: z.string().describe('The platform or provider of the resource (e.g., Coursera, edX, YouTube).'),
    type: z.enum(['Course', 'Certification', 'Project', 'Article', 'Video']).describe('The type of the learning resource.'),
    url: z.string().url().describe('A fictional URL to the resource.'),
});

const RecommendLearningResourcesOutputSchema = z.array(LearningResourceSchema);
export type RecommendLearningResourcesOutput = z.infer<typeof RecommendLearningResourcesOutputSchema>;

export async function recommendLearningResources(input: RecommendLearningResourcesInput): Promise<RecommendLearningResourcesOutput> {
  return recommendLearningResourcesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendLearningResourcesPrompt',
  input: { schema: RecommendLearningResourcesInputSchema },
  output: { schema: RecommendLearningResourcesOutputSchema },
  prompt: `You are a career advisor. Recommend 4 diverse learning resources for someone interested in a " {{{desiredCareerPath}}} " career. Include a mix of courses, certifications, and hands-on projects. Provide fictional but realistic URLs for each resource.

Output MUST be a JSON array.`,
});

const recommendLearningResourcesFlow = ai.defineFlow(
  {
    name: 'recommendLearningResourcesFlow',
    inputSchema: RecommendLearningResourcesInputSchema,
    outputSchema: RecommendLearningResourcesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
