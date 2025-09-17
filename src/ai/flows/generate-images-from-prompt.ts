'use server';

/**
 * @fileOverview Image generation flow from a text prompt.
 *
 * - generateImagesFromPrompt - A function that generates images based on a text prompt.
 * - GenerateImagesFromPromptInput - The input type for the generateImagesFromPrompt function.
 * - GenerateImagesFromPromptOutput - The return type for the generateImagesFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImagesFromPromptInputSchema = z.object({
  prompt: z.string().describe('The text prompt to generate images from.'),
});
export type GenerateImagesFromPromptInput = z.infer<typeof GenerateImagesFromPromptInputSchema>;

const GenerateImagesFromPromptOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated image.'),
});
export type GenerateImagesFromPromptOutput = z.infer<typeof GenerateImagesFromPromptOutputSchema>;

export async function generateImagesFromPrompt(input: GenerateImagesFromPromptInput): Promise<GenerateImagesFromPromptOutput> {
  return generateImagesFromPromptFlow(input);
}

const generateImagePrompt = ai.definePrompt({
  name: 'generateImagePrompt',
  input: {schema: GenerateImagesFromPromptInputSchema},
  output: {schema: GenerateImagesFromPromptOutputSchema},
  prompt: `Generate an image based on the following prompt: {{{prompt}}}`,
});

const generateImagesFromPromptFlow = ai.defineFlow(
  {
    name: 'generateImagesFromPromptFlow',
    inputSchema: GenerateImagesFromPromptInputSchema,
    outputSchema: GenerateImagesFromPromptOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.prompt,
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image.');
    }

    return {imageUrl: media.url};
  }
);
