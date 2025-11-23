import { Route } from 'lucide-react';

export function Header() {
  return (
    <header className="mb-8 w-full text-center">
      <div className="inline-flex items-center gap-3">
        <Route className="h-10 w-10 text-primary" />
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
          ChainPay Router
        </h1>
      </div>
      <p className="mt-2 text-lg text-muted-foreground">
        Seamless cross-chain payments powered by AI.
      </p>
    </header>
  );
}
