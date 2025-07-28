import { Store } from "lucide-react";

export function Header() {
  return (
    <header className="py-6 px-4 md:px-6 border-b bg-card">
      <div className="container mx-auto flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg shadow">
          <Store className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold font-headline text-foreground">
          Rubel Storefront
        </h1>
      </div>
    </header>
  );
}
