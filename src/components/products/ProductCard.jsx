//  How one product card will look
"use client"

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <Link href={`/item/${product.id}`} >
        <div className="relative h-56 overflow-hidden bg-slate-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-4">

        {/* Category */}
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-secondary">
          {product.category}
        </p>

        {/* Product Name */}
        <Link href={`/item/${product.id}`}>
          <h3 className="truncate text-base font-semibold text-foreground">
            {product.name}
          </h3>

        </Link>

        <p className="mt-1 text-sm text-slate-400">
          {product.brand}
        </p>

        {/* Rating */}
        <div className="mt-3 flex items-center gap-1 text-sm">
          <span className="text-amber-500">★</span>
          <span className="font-medium text-foreground">
            {product.rating}
          </span>
        </div>


        {/* Price */}
        <p className="mt-3 text-lg font-bold text-foreground">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-4 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
        >
          Add to Cart
        </button>
  
      </div>
    </div>
  );
}
