'use client';

import type { OptimizeBridgeRouteOutput } from '@/ai/flows/optimize-bridge-route';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, Clock, Gauge, Route as RouteIcon, Sparkles } from 'lucide-react';

interface RouteResultProps {
  route: OptimizeBridgeRouteOutput;
  onConfirm: () => void;
}

export function RouteResult({ route, onConfirm }: RouteResultProps) {
  return (
    <Card className="animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-2xl">
          <Sparkles className="h-6 w-6 text-accent" />
          Optimal Route Found
        </CardTitle>
        <CardDescription>AI has calculated the most efficient path for your payment.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-4 rounded-lg border p-4">
          <RouteIcon className="mt-1 h-5 w-5 shrink-0 text-primary" />
          <div>
            <p className="font-semibold">Bridge Route</p>
            <p className="text-muted-foreground">{route.bridgeRoute}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-4 rounded-lg border p-4">
                <Gauge className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                    <p className="font-semibold">Est. Gas Cost</p>
                    <p className="text-muted-foreground">${route.estimatedGasCost.toFixed(2)}</p>
                </div>
            </div>
            <div className="flex items-start gap-4 rounded-lg border p-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                    <p className="font-semibold">Est. Settlement Time</p>
                    <p className="text-muted-foreground">{route.estimatedSettlementTime} minutes</p>
                </div>
            </div>
        </div>

        {route.intermediateTokens && route.intermediateTokens.length > 0 && (
           <div className="flex items-start gap-4 rounded-lg border p-4">
              <ArrowRightLeft className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                  <p className="font-semibold">Intermediate Tokens</p>
                  <p className="text-muted-foreground">{route.intermediateTokens.join(' → ')}</p>
              </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={onConfirm} className="w-full">
          Confirm Payment
        </Button>
      </CardFooter>
    </Card>
  );
}
