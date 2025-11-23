'use client';

import { useState } from 'react';
import type { OptimizeBridgeRouteOutput } from '@/ai/flows/optimize-bridge-route';
import { Header } from '@/components/chainpay/Header';
import { PaymentForm } from '@/components/chainpay/PaymentForm';
import { RouteResult } from '@/components/chainpay/RouteResult';
import { TransactionStatus } from '@/components/chainpay/TransactionStatus';

type PageState = 'FORM' | 'RESULT' | 'TRANSACTION';

export default function Home() {
  const [pageState, setPageState] = useState<PageState>('FORM');
  const [route, setRoute] = useState<OptimizeBridgeRouteOutput | null>(null);

  const handleRouteFound = (data: OptimizeBridgeRouteOutput) => {
    setRoute(data);
    setPageState('RESULT');
  };

  const handleConfirmPayment = () => {
    setPageState('TRANSACTION');
  };

  const handleReset = () => {
    setRoute(null);
    setPageState('FORM');
  };

  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center px-4 py-8">
      <Header />
      <div className="w-full max-w-2xl space-y-8">
        {(pageState === 'FORM' || pageState === 'RESULT') && (
          <PaymentForm
            onRouteFound={handleRouteFound}
            isSubmitting={pageState !== 'FORM'}
          />
        )}

        {pageState === 'RESULT' && route && (
          <RouteResult route={route} onConfirm={handleConfirmPayment} />
        )}

        {pageState === 'TRANSACTION' && route && (
          <TransactionStatus onComplete={handleReset} />
        )}
      </div>
    </main>
  );
}
