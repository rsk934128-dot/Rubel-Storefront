import { Header } from "@/components/header";
import RubelStore from '@/components/RubelStore';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <RubelStore />
      </main>
      <footer className="py-6 mt-auto bg-muted/40 border-t">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          © {new Date().getFullYear()} Rubel Storefront. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
