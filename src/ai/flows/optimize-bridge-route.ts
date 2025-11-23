'use server';

/**
 * @fileOverview AI-powered bridge route optimization for cross-chain payments.
 *
 * - optimizeBridgeRoute - A function to determine the best bridge route.
 * - OptimizeBridgeRouteInput - The input type for the optimizeBridgeRoute function.
 * - OptimizeBridgeRouteOutput - The return type for the optimizeBridgeRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeBridgeRouteInputSchema = z.object({
  sourceChain: z.string().describe('The chain from which the payment is sent (e.g., Ethereum, Solana).'),
  sourceToken: z.string().describe('The token being sent (e.g., ETH, SOL, USDC).'),
  destinationChain: z.string().describe('The chain to which the payment is being sent (e.g., Polygon, Avalanche).'),
  destinationStablecoin: z.string().describe('The stablecoin to be received (e.g., USDC, USDT, DAI).'),
  amount: z.number().describe('The amount of the source token being sent.'),
});
export type OptimizeBridgeRouteInput = z.infer<typeof OptimizeBridgeRouteInputSchema>;

const OptimizeBridgeRouteOutputSchema = z.object({
  bridgeRoute: z.string().describe('The optimal bridge route, including bridge names and intermediate tokens.'),
  estimatedGasCost: z.number().describe('The estimated gas cost for the transaction.'),
  estimatedSettlementTime: z.number().describe('The estimated settlement time in minutes.'),
  intermediateTokens: z.array(z.string()).describe('List of intermediate tokens used in the route.'),
});
export type OptimizeBridgeRouteOutput = z.infer<typeof OptimizeBridgeRouteOutputSchema>;

export async function optimizeBridgeRoute(input: OptimizeBridgeRouteInput): Promise<OptimizeBridgeRouteOutput> {
  return optimizeBridgeRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeBridgeRoutePrompt',
  input: {schema: OptimizeBridgeRouteInputSchema},
  output: {schema: OptimizeBridgeRouteOutputSchema},
  prompt: `You are an AI-powered cross-chain bridge route optimizer. Given the source chain, source token, destination chain, destination stablecoin, and amount, determine the optimal bridge route, considering gas costs and settlement times.

Source Chain: {{{sourceChain}}}
Source Token: {{{sourceToken}}}
Destination Chain: {{{destinationChain}}}
Destination Stablecoin: {{{destinationStablecoin}}}
Amount: {{{amount}}}

Consider the following factors when determining the optimal route:
* Gas costs on each chain
* Settlement times for each bridge
* Availability of liquidity on each bridge
* Security of each bridge

Return the bridge route, estimated gas cost, estimated settlement time, and intermediate tokens used in the route.  Be concise, but complete.

Ensure that the bridgeRoute is a human readable string.
`,
});

const optimizeBridgeRouteFlow = ai.defineFlow(
  {
    name: 'optimizeBridgeRouteFlow',
    inputSchema: OptimizeBridgeRouteInputSchema,
    outputSchema: OptimizeBridgeRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
