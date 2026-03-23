import Link from "next/link";
import { Beaker } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        <Link href="/" className="flex items-center space-x-2 transition-colors hover:text-primary">
          <Beaker className="h-6 w-6 text-blue-600" />
          <span className="font-bold inline-block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            ChemSearch
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Search
            </Link>
            <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">
              About
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
