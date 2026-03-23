"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-full max-w-3xl mx-auto text-center px-4">
      <div className="mb-8 space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4">
          <Sparkles className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          Discover the Molecular<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
            Building Blocks
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto pt-4">
          Explore chemical structures, properties, and safety data. Instantly search by name, CAS number, or formula.
        </p>
      </div>

      <form onSubmit={handleSearch} className="w-full flex items-center space-x-2 relative group mt-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search e.g. Aspirin, H2O, 50-78-2..."
            className="w-full pl-12 pr-4 py-6 text-lg rounded-2xl border-2 border-slate-200 shadow-sm focus-visible:ring-0 focus-visible:border-blue-500 transition-all bg-white"
          />
        </div>
        <Button size="lg" type="submit" className="rounded-2xl px-8 py-6 text-lg font-semibold shadow-md shrink-0">
          Search
        </Button>
      </form>

      <div className="flex gap-4 mt-8 flex-wrap justify-center text-sm">
        <span className="px-3 py-1 bg-slate-100 rounded-full text-slate-600 font-medium">Try: Aspirin</span>
        <span className="px-3 py-1 bg-slate-100 rounded-full text-slate-600 font-medium">Try: C9H8O4</span>
        <span className="px-3 py-1 bg-slate-100 rounded-full text-slate-600 font-medium">Try: 50-78-2</span>
      </div>
    </div>
  );
}
