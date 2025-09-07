import React from "react";

export default function FiltersBar({
  q, setQ, category, setCategory,
  min, setMin, max, setMax,
  sort, setSort, categories,
  onApply, onClear
}) {
  return (
    <aside className="card sticky top-4">
      <div className="p-4 space-y-3">
        <div className="text-lg font-semibold">Filters</div>

        <input
          className="input w-full"
          placeholder="Search"
          value={q}
          onChange={(e)=>setQ(e.target.value)}
        />

        <select className="input w-full" value={category}
                onChange={(e)=>setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <div className="grid grid-cols-2 gap-2">
          <input className="input" placeholder="Min ₹" value={min}
                 onChange={(e)=>setMin(e.target.value)} />
          <input className="input" placeholder="Max ₹" value={max}
                 onChange={(e)=>setMax(e.target.value)} />
        </div>

        <select className="input w-full" value={sort}
                onChange={(e)=>setSort(e.target.value)}>
          <option value="">Sort: default</option>
          <option value="price_asc">Price ↑</option>
          <option value="price_desc">Price ↓</option>
        </select>

        <div className="flex gap-2">
          <button className="btn btn-primary flex-1" onClick={onApply}>Apply</button>
          <button className="btn flex-1" onClick={onClear}>Clear</button>
        </div>
      </div>
    </aside>
  );
}
