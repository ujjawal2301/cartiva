"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/cart/CartItem";
import CartSummary from "@/components/cart/CartSummary";

export default function CartPage() {
    const { cart } = useCart();

    // Empty cart state
    if (cart.length === 0) {
        return (
            <div className="mx-auto flex min-h-[60vh] w-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-foreground">
                    Your Cart is Empty
                </h1>

                <p className="mt-3 text-secondary">
                    Looks like you have not added anything to your cart yet.
                </p>

                <Link
                    href="/"
                    className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto min-h-[60vh] w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

            {/* Page Heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-foreground">
                    Shopping Cart
                </h1>

                <p className="mt-2 text-secondary">
                    You have {cart.length} different products in your cart.
                </p>
            </div>

            {/* Cart Items and Summary */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">

                {/* Cart Items */}
                <div className="rounded-2xl border border-border bg-white px-5 sm:px-6">
                    {cart.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </div>

                {/* Cart Summary */}
                <CartSummary cart={cart} />

            </div>
        </div>
    );
}