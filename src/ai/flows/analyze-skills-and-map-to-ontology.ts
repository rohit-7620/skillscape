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

const ProficiencySchema = z.object({
  skill: z.string().describe('The name of the skill.'),
  proficiency: z
    .number()
    .min(1)
    .max(100)
    .describe(
      'A score from 1-100 representing the estimated proficiency level based on the user input.'
    ),
});

const AnalyzeSkillsOutputSchema = z.object({
  keyProficiencies: z
    .array(ProficiencySchema)
    .describe('A list of key skills and their estimated proficiency scores.'),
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
  prompt: `You are an AI career advisor. Analyze the following skills, experiences, and interests provided by the user to identify their key proficiencies, assign a proficiency score (1-100) for each, identify related skills based on a skills ontology, and suggest potential career paths.

Skills, Experiences, and Interests: {{{skills}}}

Provide a proficiency score based on how strongly the user has mentioned the skill or related experiences. For example, if they mention 'expert in React' give a high score, but if they just list 'React', give a moderate score.

Output a JSON object with 'keyProficiencies' as an array of objects, 'relatedSkills' as a string, and 'potentialCareerPaths' as a string.
`,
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
