"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

function SearchInput() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get("search") || "";
  const [query, setQuery] = useState(searchQuery);

  const clearSearch = () => {
    setQuery("");
    router.replace("/");
  };

  return (
    <form action="/" method="GET" className="hidden max-w-xl flex-1 md:block">
      <div className="flex items-center rounded-xl border border-border bg-background px-4 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
        <Search size={19} className="shrink-0 text-secondary" />

        <input
          type="text"
          name="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for products..."
          className="h-11 w-full bg-transparent px-3 text-sm text-foreground outline-none placeholder:text-slate-400"
        />

        {searchQuery && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="ml-2 rounded-full p-1 text-secondary transition hover:bg-slate-200 hover:text-foreground"
          >
            <X size={18} />
          </button>
        )}

        <button type="submit" className="sr-only">
          Search
        </button>
      </div>
    </form>
  );
}

export default function SearchBar() {
  return (
    <Suspense fallback={<div className="hidden max-w-xl flex-1 md:block" />}>
      <SearchInput />
    </Suspense>
  );
}