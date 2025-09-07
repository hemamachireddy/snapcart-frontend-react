import React from "react";
import * as cart from "../services/cart";

// Helper: INR currency
const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

// Safe number coercion (backend may send strings for numeric columns)
function toNum(x) {
  if (typeof x === "number") return x;
  const n = parseFloat(x ?? 0);
  return Number.isFinite(n) ? n : 0;
}

// Always compute the total from the current items (no deltas = no drift)
function computeTotal(items) {
  return (items ?? []).reduce((sum, line) => {
    const qty = toNum(line?.qty);
    const price = toNum(line?.item?.price);
    return sum + qty * price;
  }, 0);
}

export default function CartPage() {
  const [data, setData] = React.useState({ items: [], total: 0 });
  const [loading, setLoading] = React.useState(false);

  async function load() {
    setLoading(true);
    try {
      const fresh = await cart.get();
      const items = fresh?.items ?? [];
      setData({ items, total: computeTotal(items) });
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    load();
  }, []);

  // Optimistically set a new quantity and recompute total from items
  function optimisticSetQty(lineId, newQty) {
    setData((prev) => {
      const items = prev.items.map((l) =>
        l.id === lineId ? { ...l, qty: toNum(newQty) } : l
      );
      return { items, total: computeTotal(items) };
    });
  }

  async function onQtyChange(line, e) {
    const targetQty = toNum(e.target.value);
    const currentQty = toNum(line.qty);
    if (targetQty === currentQty) return;

    // Optimistic UI
    optimisticSetQty(line.id, targetQty);

    // Persist as a delta via service (uses /cart/add for +delta, /cart/remove for -delta)
    try {
      await cart.setQuantity(line.item.id, targetQty, currentQty);
      // If the backend corrects anything, pull the authoritative state:
      // (Usually not needed, but safe)
      // await load();
    } catch (err) {
      // Revert if server rejects
      await load();
    }
  }

  async function onRemove(line) {
    // Optimistic remove + recompute total from remaining items
    setData((prev) => {
      const items = prev.items.filter((l) => l.id !== line.id);
      return { items, total: computeTotal(items) };
    });

    try {
      // Decrement exactly the existing qty (no remove-all roundtrip)
      await cart.dec(line.item.id, toNum(line.qty) || 1);
    } catch {
      await load();
    }
  }

  async function onClear() {
    const snapshot = data;
    setData({ items: [], total: 0 });
    try {
      await cart.clear();
    } catch {
      setData(snapshot);
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="h-6 w-40 bg-gray-200 rounded mb-4 animate-pulse" />
        <div className="h-24 bg-gray-200 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6 p-4">
      <div className="lg:col-span-2">
        <div className="bg-white rounded-2xl shadow p-4">
          <h2 className="text-xl font-semibold mb-3">Your Cart</h2>

          {data.items.length === 0 ? (
            <p className="text-gray-500">No items yet.</p>
          ) : (
            <ul className="divide-y">
              {data.items.map((l) => (
                <li
                  key={l.id}
                  className="py-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="font-semibold truncate">
                      {l.item?.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {INR.format(toNum(l.item?.price))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      className="border rounded-lg px-2 py-1"
                      value={toNum(l.qty)}
                      onChange={(e) => onQtyChange(l, e)}
                    >
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>

                    <button
                      className="text-red-600 hover:bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                      onClick={() => onRemove(l)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <aside className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow sticky top-4 p-4">
          <h3 className="text-lg font-semibold">Summary</h3>
          <div className="flex items-center justify-between text-xl my-3">
            <span>Total</span>
            <span className="font-extrabold">
              {INR.format(toNum(data.total))}
            </span>
          </div>
          <button
            className="w-full border rounded-xl py-2 hover:bg-gray-50"
            onClick={onClear}
            disabled={data.items.length === 0}
          >
            Clear Cart
          </button>
        </div>
      </aside>
    </div>
  );
}
