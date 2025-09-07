import React from "react";

export default function ItemCard({ item, priceLabel, onAdd, loading }) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm bg-white flex flex-col">
      <div className="bg-gray-50">
        <img
          src={item.image_url}
          alt={item.name}
          className="w-full aspect-[4/3] object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-3 flex-1 flex flex-col">
        <div className="text-sm text-gray-500">{item.category}</div>
        <div className="font-semibold leading-snug line-clamp-2 mt-0.5">{item.name}</div>
        <div className="text-xs text-gray-500 line-clamp-2 mt-1">{item.description}</div>

        <div className="mt-auto pt-3">
          <div className="text-xl font-bold mb-3">{priceLabel}</div>
          <button
            className={`w-full rounded-lg text-white px-3 py-2 ${loading ? "bg-gray-400" : "bg-black hover:opacity-90"}`}
            onClick={onAdd}
            disabled={loading}
          >
            {loading ? "Adding…" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
