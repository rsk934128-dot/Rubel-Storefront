'use server';

/**
 * @fileOverview An AI agent for providing smart app recommendations based on user preferences.
 *
 * - getSmartAppRecommendations - A function that returns app recommendations.
 * - SmartAppRecommendationsInput - The input type for the getSmartAppRecommendations function.
 * - SmartAppRecommendationsOutput - The return type for the getSmartAppRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartAppRecommendationsInputSchema = z.object({
  userHistory: z
    .array(z.string())
    .describe('List of package IDs of apps the user has previously downloaded.'),
  categoryPreferences: z
    .array(z.string())
    .describe('List of categories the user prefers.'),
  availableApps: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      package_id: z.string(),
      description: z.string(),
      version: z.string(),
      size: z.string(),
      apk_url: z.string(),
      icon_url: z.string(),
      category: z.string(),
      data_ai_hint: z.string(),
    })
  ).describe('List of available apps with their details.'),
});
export type SmartAppRecommendationsInput = z.infer<typeof SmartAppRecommendationsInputSchema>;

const SmartAppRecommendationsOutputSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    package_id: z.string(),
    description: z.string(),
    version: z.string(),
    size: z.string(),
    apk_url: z.string(),
    icon_url: z.string(),
    category: z.string(),
    data_ai_hint: z.string(),
  })
);
export type SmartAppRecommendationsOutput = z.infer<typeof SmartAppRecommendationsOutputSchema>;

export async function getSmartAppRecommendations(input: SmartAppRecommendationsInput): Promise<SmartAppRecommendationsOutput> {
  return smartAppRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartAppRecommendationsPrompt',
  input: {schema: SmartAppRecommendationsInputSchema},
  output: {schema: SmartAppRecommendationsOutputSchema},
  prompt: `You are an AI assistant that suggests apps to users based on their download history and category preferences.

User History: {{#if userHistory}}{{#each userHistory}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}
Category Preferences: {{#if categoryPreferences}}{{#each categoryPreferences}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}

Available Apps:
{{#each availableApps}}
- {{this.name}} ({{this.package_id}}): {{this.description}}
{{/each}}

Based on the user's history and preferences, recommend up to 3 apps from the 'Available Apps' list that the user would be most interested in. You must only return app objects directly from the provided 'Available Apps' list. Do not modify the objects in any way. Return the full app objects as a JSON array.
`,
});

const smartAppRecommendationsFlow = ai.defineFlow(
  {
    name: 'smartAppRecommendationsFlow',
    inputSchema: SmartAppRecommendationsInputSchema,
    outputSchema: SmartAppRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      return [];
    }
    // Ensure all recommended apps exist in the original availableApps list
    const recommendedPackageIds = new Set(output.map(app => app.package_id));
    const validRecommendations = input.availableApps.filter(app => recommendedPackageIds.has(app.package_id));
    
    // If the model returns fewer than desired valid apps, fill with other available apps.
    if (validRecommendations.length < Math.min(3, output.length)) {
      const existingIds = new Set(validRecommendations.map(app => app.id));
      const additionalApps = input.availableApps.filter(app => !existingIds.has(app.id));
      const needed = Math.min(3, output.length) - validRecommendations.length;
      validRecommendations.push(...additionalApps.slice(0, needed));
    }
    
    return validRecommendations.slice(0, 3);
  }
);
