
'use server';

/**
 * @fileOverview A career path recommendation AI agent.
 *
_ * - recommendCareerPaths - A function that handles the career path recommendation process.
 * - RecommendCareerPathsInput - The input type for the recommendCareerPaths function.
 * - RecommendCareerPathsOutput - The return type for the recommendCareerPaths function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCareerPathsInputSchema = z.object({
  skills: z
    .string()
    .describe("A comma separated list of skills, experiences, and interests of the user."),
});
export type RecommendCareerPathsInput = z.infer<typeof RecommendCareerPathsInputSchema>;

const CareerPathSchema = z.object({
  title: z.string().describe("The title of the career path."),
  description: z.string().describe("A detailed description of the career path, including typical responsibilities and required skills."),
  trendingOpportunities: z.string().describe("Information about trending opportunities in the job market for this career path."),
  examplePositions: z.string().describe("Example job positions for this career path."),
});

const RecommendCareerPathsOutputSchema = z.array(CareerPathSchema);
export type RecommendCareerPathsOutput = z.infer<typeof RecommendCareerPathsOutputSchema>;

export async function recommendCareerPaths(input: RecommendCareerPathsInput): Promise<RecommendCareerPathsOutput> {
  return recommendCareerPathsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCareerPathsPrompt',
  input: {schema: RecommendCareerPathsInputSchema},
  output: {schema: RecommendCareerPathsOutputSchema},
  prompt: `You are an AI career advisor. Analyze the user's skills, experiences, and interests to provide personalized career path suggestions relevant to the job market in India.

Skills, Experiences, and Interests: {{{skills}}}

Consider current job market trends in India and provide a detailed description of each career path, including typical responsibilities, required skills, trending opportunities, and example job positions. Return an array of possible career paths.  Do not suggest more than 5 career paths.

Output MUST be a JSON array.
`, config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const recommendCareerPathsFlow = ai.defineFlow(
  {
    name: 'recommendCareerPathsFlow',
    inputSchema: RecommendCareerPathsInputSchema,
    outputSchema: RecommendCareerPathsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
