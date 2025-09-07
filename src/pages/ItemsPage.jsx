import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import * as itemsApi from "../services/items";
import ProductCard from "../components/ProductCard";

const rupee = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function parseNumber(v) {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export default function ItemsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const nav = useNavigate();

  // Restore filters from URL (persist across refresh)
  const [q, setQ] = React.useState(searchParams.get("q") ?? "");
  const [category, setCategory] = React.useState(searchParams.get("category") ?? "");
  const [min, setMin] = React.useState(searchParams.get("min") ?? "");
  const [max, setMax] = React.useState(searchParams.get("max") ?? "");
  const [sort, setSort] = React.useState(searchParams.get("sort") ?? "");

  const [categories, setCategories] = React.useState([]);
  const categoriesFrozen = React.useRef(false);

  const [list, setList] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  // Fetch and keep categories one time (won't reset when you tweak filters)
  React.useEffect(() => {
    if (categoriesFrozen.current) return;
    (async () => {
      try {
        const all = await itemsApi.list({});
        const uniq = Array.from(new Set(all.map((i) => i.category))).filter(Boolean).sort();
        setCategories(uniq);
        categoriesFrozen.current = true;
      } catch {
        // ignore
      }
    })();
  }, []);

  // Fetch items when URL params change
  React.useEffect(() => {
    const s_q = searchParams.get("q") ?? "";
    const s_cat = searchParams.get("category") ?? "";
    const s_min = searchParams.get("min");
    const s_max = searchParams.get("max");
    const s_sort = searchParams.get("sort") ?? "";

    const minNum = parseNumber(s_min);
    const maxNum = parseNumber(s_max);

    const params = {};
    if (s_q) params.q = s_q;
    if (s_cat) params.category = s_cat;
    if (s_sort) params.sort = s_sort;

    // Your rule:
    // only max => min=0; only min => >= min; both => between
    if (maxNum !== null && (minNum === null || minNum < 0)) {
      params.min = 0;
      params.max = maxNum;
    } else if (minNum !== null && maxNum === null) {
      params.min = minNum;
    } else if (minNum !== null && maxNum !== null) {
      params.min = minNum;
      params.max = maxNum;
    }

    setLoading(true);
    itemsApi
      .list(params)
      .then(setList)
      .finally(() => setLoading(false));
  }, [searchParams]);

  function applyFilters() {
    const minNum = parseNumber(min);
    const maxNum = parseNumber(max);

    const next = {};
    if (q) next.q = q;
    if (category) next.category = category;
    if (sort) next.sort = sort;

    if (maxNum !== null && (minNum === null || minNum < 0)) {
      next.min = 0;
      next.max = maxNum;
    } else if (minNum !== null && maxNum === null) {
      next.min = minNum;
    } else if (minNum !== null && maxNum !== null) {
      next.min = minNum;
      next.max = maxNum;
    }

    setSearchParams(next, { replace: true });
  }

  function clearFilters() {
    setQ("");
    setCategory("");
    setMin("");
    setMax("");
    setSort("");
    setSearchParams({}, { replace: true });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Filters */}
      <div className="grid lg:grid-cols-4 gap-6 mb-6">
        <div className="lg:col-span-1">
          <div className="sticky top-4">
            <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-4 space-y-3">
              <div className="text-lg font-semibold">Filters</div>

              <input
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />

              <select
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <div className="flex gap-2">
                <input
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Min ₹"
                  inputMode="numeric"
                  value={min}
                  onChange={(e) => setMin(e.target.value)}
                />
                <input
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Max ₹"
                  inputMode="numeric"
                  value={max}
                  onChange={(e) => setMax(e.target.value)}
                />
              </div>

              <select
                className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="">Sort: default</option>
                <option value="price_asc">Price ↑</option>
                <option value="price_desc">Price ↓</option>
              </select>

              <div className="flex gap-2 pt-1">
                <button
                  className="flex-1 rounded-xl bg-indigo-600 text-white py-2 font-semibold hover:bg-indigo-700"
                  onClick={applyFilters}
                >
                  Apply
                </button>
                <button className="rounded-xl border border-slate-300 px-4 py-2" onClick={clearFilters}>
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 rounded-2xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : list.length === 0 ? (
            <div className="text-slate-600">No items found.</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
              {list.map((it) => (
                <ProductCard
                  key={it.id}
                  item={it}
                  onAdded={() => {
                    // tiny visual nudge without toast
                    // you can add a subtle highlight later if you like
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
