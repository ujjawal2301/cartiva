"use client";

import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import products from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function ProductDetails({ params }) {
    const { addToCart } = useCart();

    // Get dynamic product ID from URL
    const { id } = useParams();

    // Find the matching product
    const product = products.find(
        (item) => String(item.id) === id
    );

    // Show 404 if product doesn't exist
    if (!product) {
        notFound();
    }

    return (
        <div className="mx-auto min-h-[60vh] w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

            {/* Breadcrumb */}
            <div className="mb-6 text-sm text-secondary">
                <Link href="/" className="transition hover:text-primary">
                    Home
                </Link>
                <span className="mx-2">/</span>
                <span>{product.name}</span>
            </div>

            {/* Product Details */}
            <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-border bg-white p-6 md:grid-cols-2 md:p-10">

                {/* Product Image */}
                <div className="overflow-hidden rounded-2xl bg-slate-100">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-[350px] w-full object-cover md:h-[450px]"
                    />
                </div>

                {/* Product Info */}
                <div>
                    <p className="text-sm font-medium uppercase tracking-wide text-secondary">
                        {product.category}
                    </p>

                    <h1 className="mt-3 text-3xl font-bold text-foreground">
                        {product.name}
                    </h1>

                    <p className="mt-2 text-secondary">
                        Brand: {product.brand}
                    </p>

                    {/* Rating */}
                    <div className="mt-5 flex items-center gap-2">
                        <span className="text-xl text-amber-500">★</span>
                        <span className="font-medium">{product.rating}</span>
                        <span className="text-sm text-secondary">Customer Rating</span>
                    </div>

                    {/* Price */}
                    <p className="mt-6 text-3xl font-bold text-foreground">
                        ₹{product.price.toLocaleString("en-IN")}
                    </p>

                    {/* Description */}
                    <p className="mt-5 leading-7 text-secondary">
                        {product.description}
                    </p>

                    {/* Add to Cart */}
                    <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-hover sm:w-auto"
                    >
                        <ShoppingCart size={19} />
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}