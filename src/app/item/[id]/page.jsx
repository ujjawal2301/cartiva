"use client";

import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import products from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export default function ProductDetails({ params }) {
    const { cart, addToCart, updateQuantity } = useCart();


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

    // Get product quantity fromn globalcart
    const cartItem = cart.find(
        (item) => item.id === product.id
    );

    const quantity = cartItem ? Number(cartItem.quantity) : 1;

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
                <div className="relative h-[400px] w-full overflow-hidden ">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain rounded-xl"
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

                    {/* Quantity Controls */}
                    <div className="mt-8 flex items-center gap-3">
                        <button type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            disabled={!cartItem || quantity <= 1}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-lg transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            -
                        </button>
                        <span className="min-w-6 text-center font-medium">{quantity}</span>
                        <button type="button"
                            onClick={() => {
                                if (cartItem) {
                                    updateQuantity(product.id, quantity + 1);
                                } else {
                                    addToCart(product);
                                }
                            }}
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-lg transition hover:bg-slate-100"
                        >
                            +
                        </button>
                    </div>

                    {/* Add to Cart */}
                    <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-primary-hover sm:w-auto"
                    >
                        <ShoppingCart size={19} />
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}