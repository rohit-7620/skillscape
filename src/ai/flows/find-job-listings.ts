
'use server';
/**
 * @fileOverview Finds relevant job listings for a given career path.
 *
 * - findJobListings - A function to find job listings.
 * - FindJobListingsInput - The input type for the function.
 * - FindJobListingsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FindJobListingsInputSchema = z.object({
  desiredCareerPath: z.string().describe('The career path to find jobs for.'),
});
export type FindJobListingsInput = z.infer<typeof FindJobListingsInputSchema>;

const JobListingSchema = z.object({
    title: z.string().describe('The job title.'),
    company: z.string().describe('The name of the company hiring.'),
    location: z.string().describe('The location of the job (e.g., City, ST or Remote). Should be a city in India.'),
    url: z.string().url().describe('A fictional URL to the job application.'),
});

const FindJobListingsOutputSchema = z.array(JobListingSchema);
export type FindJobListingsOutput = z.infer<typeof FindJobListingsOutputSchema>;

export async function findJobListings(input: FindJobListingsInput): Promise<FindJobListingsOutput> {
  return findJobListingsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'findJobListingsPrompt',
  input: { schema: FindJobListingsInputSchema },
  output: { schema: FindJobListingsOutputSchema },
  prompt: `You are a job search assistant. Find 4 relevant, fictional job listings for a " {{{desiredCareerPath}}} " career. The job locations should be in India. Create realistic company names. Provide fictional but valid URLs for each listing.

Output MUST be a JSON array.`,
});

const findJobListingsFlow = ai.defineFlow(
  {
    name: 'findJobListingsFlow',
    inputSchema: FindJobListingsInputSchema,
    outputSchema: FindJobListingsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
