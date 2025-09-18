'use server';
/**
 * @fileOverview Analyzes the skill gaps between a user's current skills and the requirements of a desired career path.
 *
 * - analyzeSkillGaps - A function that analyzes the skill gaps.
 * - AnalyzeSkillGapsInput - The input type for the analyzeSkillGaps function.
 * - AnalyzeSkillGapsOutput - The return type for the analyzeSkillGaps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSkillGapsInputSchema = z.object({
  userSkills: z
    .string()
    .describe('A comma-separated list of the user\u2019s current skills.'),
  desiredCareerPath: z.string().describe('The user\u2019s desired career path.'),
});
export type AnalyzeSkillGapsInput = z.infer<typeof AnalyzeSkillGapsInputSchema>;

const AnalyzeSkillGapsOutputSchema = z.object({
  skillGaps: z
    .string()
    .describe(
      'A detailed explanation of the gaps between the user\u2019s current skills and those required for their desired career path.'
    ),
  suggestedSkillsToLearn: z
    .string()
    .describe(
      'A list of skills the user should learn, to be successful in their desired career path.'
    ),
});
export type AnalyzeSkillGapsOutput = z.infer<typeof AnalyzeSkillGapsOutputSchema>;

export async function analyzeSkillGaps(
  input: AnalyzeSkillGapsInput
): Promise<AnalyzeSkillGapsOutput> {
  return analyzeSkillGapsFlow(input);
}

const analyzeSkillGapsPrompt = ai.definePrompt({
  name: 'analyzeSkillGapsPrompt',
  input: {schema: AnalyzeSkillGapsInputSchema},
  output: {schema: AnalyzeSkillGapsOutputSchema},
  prompt: `You are a career advisor. Analyze the skill gaps between the user's current skills and those required for their desired career path. Provide a detailed explanation of the gaps and suggest skills to learn.

User's Current Skills: {{{userSkills}}}
Desired Career Path: {{{desiredCareerPath}}}

Skill Gaps:
Suggested Skills to Learn: `,
});

const analyzeSkillGapsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillGapsFlow',
    inputSchema: AnalyzeSkillGapsInputSchema,
    outputSchema: AnalyzeSkillGapsOutputSchema,
  },
  async input => {
    const {output} = await analyzeSkillGapsPrompt(input);
    return output!;
  }
);
