'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Circle, Loader2, PartyPopper } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

interface TransactionStatusProps {
  onComplete: () => void;
}

const steps = [
  { name: 'Payment Initiated', duration: 1000 },
  { name: 'Token Conversion', duration: 2500 },
  { name: 'Bridging Funds', duration: 4000 },
  { name: 'Payment Settled', duration: 1500 },
];

export function TransactionStatus({ onComplete }: TransactionStatusProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prevStep => prevStep + 1);
      }, steps[currentStep].duration);
      return () => clearTimeout(timer);
    } else if (!isCompleted) {
        setIsCompleted(true);
    }
  }, [currentStep, isCompleted]);

  const getStatusIcon = (stepIndex: number) => {
    if (stepIndex < currentStep) {
      return <CheckCircle2 className="h-6 w-6 text-green-400" />;
    }
    if (stepIndex === currentStep && !isCompleted) {
      return <Loader2 className="h-6 w-6 animate-spin text-primary" />;
    }
    return <Circle className="h-6 w-6 text-muted-foreground" />;
  };
  
  return (
    <Card className="animate-in fade-in-0 slide-in-from-bottom-5 duration-500">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          {isCompleted ? "Transaction Complete!" : "Transaction in Progress..."}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isCompleted ? (
            <div className="flex flex-col items-center justify-center space-y-4 p-8 text-center">
                <PartyPopper className="h-16 w-16 text-accent" />
                <p className="text-lg font-medium">Your payment has been successfully settled.</p>
                <p className="text-muted-foreground">Thank you for using ChainPay Router!</p>
                <Button onClick={onComplete} className="mt-4">
                    Make another payment
                </Button>
            </div>
        ) : (
            <ul className="space-y-6">
            {steps.map((step, index) => (
                <li key={step.name} className="flex items-center gap-4">
                <div className="flex h-8 w-8 items-center justify-center">
                    {getStatusIcon(index)}
                </div>
                <span className={cn(
                    "text-lg",
                    index > currentStep && "text-muted-foreground",
                    index === currentStep && "text-primary-foreground font-medium",
                    index < currentStep && "text-green-400/80"
                )}>
                    {step.name}
                </span>
                </li>
            ))}
            </ul>
        )}
      </CardContent>
    </Card>
  );
}
