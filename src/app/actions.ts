'use server';

import { optimizeBridgeRoute, OptimizeBridgeRouteInput, OptimizeBridgeRouteOutput } from "@/ai/flows/optimize-bridge-route";

export async function getOptimalRoute(input: OptimizeBridgeRouteInput): Promise<OptimizeBridgeRouteOutput> {
    try {
        const result = await optimizeBridgeRoute(input);
        return result;
    } catch (e) {
        console.error(e);
        throw new Error('Failed to find an optimal route. The AI model may be unavailable or the input is invalid.');
    }
}
