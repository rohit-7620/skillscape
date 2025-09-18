
'use server';
/**
 * @fileOverview Generates a professional work experience summary using AI.
 *
 * - generateWorkExperience - A function to generate work experience details.
 * - GenerateWorkExperienceInput - The input type for the function.
 * - GenerateWorkExperienceOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateWorkExperienceInputSchema = z.object({
  jobTitle: z.string().describe('The title of the job.'),
  company: z.string().describe('The name of the company.'),
});
export type GenerateWorkExperienceInput = z.infer<typeof GenerateWorkExperienceInputSchema>;

const GenerateWorkExperienceOutputSchema = z.object({
  responsibilities: z.string().describe('A bulleted list of 3-5 key responsibilities and achievements for this role. Start each line with a hyphen.'),
});
export type GenerateWorkExperienceOutput = z.infer<typeof GenerateWorkExperienceOutputSchema>;

export async function generateWorkExperience(input: GenerateWorkExperienceInput): Promise<GenerateWorkExperienceOutput> {
  return generateWorkExperienceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWorkExperiencePrompt',
  input: { schema: GenerateWorkExperienceInputSchema },
  output: { schema: GenerateWorkExperienceOutputSchema },
  prompt: `You are a professional resume writer. Generate a compelling, bulleted list of 3-5 key responsibilities and achievements for a resume.

The role is '{{{jobTitle}}}' at '{{{company}}}'.

Focus on action verbs and quantifiable results. The output should be a single string, with each point starting with a hyphen and separated by a newline.
`,
});

const generateWorkExperienceFlow = ai.defineFlow(
  {
    name: 'generateWorkExperienceFlow',
    inputSchema: GenerateWorkExperienceInputSchema,
    outputSchema: GenerateWorkExperienceOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
