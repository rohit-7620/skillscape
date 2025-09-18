'use server';
/**
 * @fileOverview Analyzes user-provided skills, identifies key proficiencies, and maps them to a skills ontology.
 *
 * - analyzeSkillsAndMapToOntology - A function that handles the skill analysis and mapping process.
 * - AnalyzeSkillsInput - The input type for the analyzeSkillsAndMapToOntology function.
 * - AnalyzeSkillsOutput - The return type for the analyzeSkillsAndMapToOntology function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSkillsInputSchema = z.object({
  skills: z
    .string()
    .describe('A comma-separated list of skills, experiences, and interests provided by the user.'),
});
export type AnalyzeSkillsInput = z.infer<typeof AnalyzeSkillsInputSchema>;

const AnalyzeSkillsOutputSchema = z.object({
  keyProficiencies: z
    .string()
    .describe('A list of key skills and proficiencies identified from the user input.'),
  relatedSkills: z
    .string()
    .describe('A list of related or complementary skills based on a skills ontology.'),
  potentialCareerPaths: z
    .string()
    .describe('Suggested career paths based on the identified skills and related skills.'),
});
export type AnalyzeSkillsOutput = z.infer<typeof AnalyzeSkillsOutputSchema>;

export async function analyzeSkillsAndMapToOntology(
  input: AnalyzeSkillsInput
): Promise<AnalyzeSkillsOutput> {
  return analyzeSkillsAndMapToOntologyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSkillsAndMapToOntologyPrompt',
  input: {schema: AnalyzeSkillsInputSchema},
  output: {schema: AnalyzeSkillsOutputSchema},
  prompt: `You are an AI career advisor. Analyze the following skills, experiences, and interests provided by the user to identify their key proficiencies, related skills based on a skills ontology, and potential career paths.

Skills, Experiences, and Interests: {{{skills}}}

Output the key proficiencies, related skills, and potential career paths in a structured format.

Key Proficiencies:
- ...
Related Skills:
- ...
Potential Career Paths:
- ...`,
});

const analyzeSkillsAndMapToOntologyFlow = ai.defineFlow(
  {
    name: 'analyzeSkillsAndMapToOntologyFlow',
    inputSchema: AnalyzeSkillsInputSchema,
    outputSchema: AnalyzeSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
