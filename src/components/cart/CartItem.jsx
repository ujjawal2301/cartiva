"use client";

import { useCart } from "@/context/CartContext";
import { Trash2 } from "lucide-react";
import Image from "next/image";

export default function CartItem({ item }) {
    const { updateQuantity, removeFromCart } = useCart();

    return (
        <div className="flex flex-col gap-4 border-b border-border py-6 last:border-0 sm:flex-row sm:items-center sm:gap-5">
            {/* Product Image */}
            <Image
                src={item.image}
                alt={item.name}
                width={96}
                height={96}
                className="h-24 w-24 shrink-0 rounded-xl bg-slate-100 object-cover"
            />

            {/* Product Details */}
            <div className="min-w-0 flex-1">
                <h2 className="truncate font-semibold text-foreground">{item.name}</h2>

                <p className="mt-1 text-sm text-secondary">{item.brand}</p>

                <p className="mt-2 font-bold text-foreground">
                    ₹{item.price.toLocaleString("en-IN")}
                </p>

                {/* Quantity Controls */}
                <div className="mt-3 flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity === 1}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-lg transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        −
                    </button>

                    <span className="min-w-5 text-center text-sm font-medium">
                        {item.quantity}
                    </span>

                    <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-lg transition hover:bg-slate-100"
                    >
                        +
                    </button>

                    <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="ml-2 flex items-center gap-1.5 text-sm text-red-500 transition hover:text-red-700"
                    >
                        <Trash2 size={16} />
                        Remove
                    </button>
                </div>
            </div>

            {/* Item Total */}
            <div className="shrink-0 sm:w-32 sm:text-right">
                <p className="font-semibold text-foreground">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
            </div>

        </div>
    );
}