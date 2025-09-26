import { Wallet } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b bg-background/80 px-4 py-3 backdrop-blur-md md:px-6">
      <Wallet className="h-7 w-7 text-primary" />
      <h1 className="text-2xl font-bold font-headline text-foreground">
        BalanceEase
      </h1>
    </header>
  );
}
