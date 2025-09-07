import React from "react";
import * as cart from "../services/cart";

const rupee = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ProductCard({ item, onAdded }) {
  const [busy, setBusy] = React.useState(false);

  async function addOne() {
    setBusy(true);
    try {
      await cart.add(item.id, 1);
      onAdded?.(item.id);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
      <div className="aspect-square overflow-hidden bg-slate-100">
        <img
          src={item.image_url}
          alt={item.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="text-sm text-slate-500">{item.category}</div>
        <div className="font-semibold text-slate-900 mt-1 line-clamp-2">{item.name}</div>

        {/* price + button row with space */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="text-lg font-bold text-emerald-700">{rupee.format(item.price)}</div>
          <button
            onClick={addOne}
            disabled={busy}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-60"
          >
            {busy ? "Adding…" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
