"use client";

export default function CartSummary({ cart }) {
  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Delivery charges
  const deliveryCharge = subtotal >= 3000 ? 0 : 99;

  // Calculate total
  const total = subtotal + deliveryCharge;

  return (
    <div className="h-fit rounded-2xl border border-border bg-white p-6">
      <h2 className="text-xl font-bold text-foreground">
        Order Summary
      </h2>

      <div className="mt-6 space-y-4 text-sm">
        <div className="flex justify-between">
          <span className="text-secondary">Subtotal</span>
          <span className="font-medium">
            ₹{subtotal.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-secondary">Delivery Charges</span>
          <span className="font-medium">
            {deliveryCharge === 0
              ? "FREE"
              : `₹${deliveryCharge.toLocaleString("en-IN")}`}
          </span>
        </div>

        <div className="border-t border-border pt-4">
          <div className="flex justify-between text-base font-bold">
            <span>Total</span>
            <span>
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="mt-6 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
      >
        Proceed to Checkout
      </button>

      <p className="mt-3 text-center text-xs text-secondary">
        Delivery is free on orders above ₹3,000.
      </p>
    </div>
  );
}