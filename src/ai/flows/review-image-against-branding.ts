'use server';
/**
 * @fileOverview An AI agent that reviews generated images against branding guidelines.
 *
 * - reviewImage - A function that reviews the image against branding guidelines.
 * - ReviewImageInput - The input type for the reviewImage function.
 * - ReviewImageOutput - The return type for the reviewImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReviewImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "The AI generated image to review, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  brandingGuidelines: z
    .string()
    .describe('The branding guidelines to review the image against.'),
  requirements: z.string().describe('The specific requirements for the image.'),
});
export type ReviewImageInput = z.infer<typeof ReviewImageInputSchema>;

const ReviewImageOutputSchema = z.object({
  isCompliant: z
    .boolean()
    .describe('Whether the image complies with the branding guidelines and requirements.'),
  feedback: z
    .string()
    .describe('Feedback on the image, including any areas that need improvement.'),
});
export type ReviewImageOutput = z.infer<typeof ReviewImageOutputSchema>;

export async function reviewImage(input: ReviewImageInput): Promise<ReviewImageOutput> {
  return reviewImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reviewImagePrompt',
  input: {schema: ReviewImageInputSchema},
  output: {schema: ReviewImageOutputSchema},
  prompt: `You are a branding expert. Review the generated image against the following branding guidelines and requirements and determine if it is compliant.\n\nBranding Guidelines: {{{brandingGuidelines}}}\nRequirements: {{{requirements}}}\nImage: {{media url=imageDataUri}}\n\nIs the image compliant with the branding guidelines and requirements? Provide a detailed explanation.\n`,
});

const reviewImageFlow = ai.defineFlow(
  {
    name: 'reviewImageFlow',
    inputSchema: ReviewImageInputSchema,
    outputSchema: ReviewImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
