"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Search,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import SearchBar from "./SearchBar";
import { useCart } from "@/context/CartContext"

export default function Header() {
  const { cart } = useCart();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
            <ShoppingBag size={23} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-foreground">
            Cartiva
          </span>
        </Link>

        {/* Search Bar */}
        <SearchBar />

        {/* Header Actions */}
        <div className="flex items-center gap-3">

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            <ShoppingCart size={19} />
            <span className="hidden sm:inline">Cart</span>

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-xs text-white">
          {cartCount}
            </span>
          </Link>

          {/* Profile */}
          <button
            type="button"
            aria-label="User profile"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-border text-secondary transition hover:bg-background sm:flex"
          >
            <UserRound size={20} />
          </button>

        </div>
      </div>
    </header>
  );
}