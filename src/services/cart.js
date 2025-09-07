import api from "../lib/api";

/** GET /api/cart → { items: [{ id, item, qty }], total } */
export async function get() {
  const { data } = await api.get("/cart");
  return data;
}

/** POST /api/cart/add?item_id=&qty=  (Swagger shows this endpoint) */
export async function add(itemId, qty = 1) {
  const { data } = await api.post("/cart/add", null, {
    params: { item_id: itemId, qty },
  });
  return data;
}

/** Try to decrement N units in one call; fall back to looping removeOnce */
export async function dec(itemId, qty = 1) {
  const n = Math.max(1, Number(qty) || 1);

  // Preferred: a remove endpoint that accepts qty
  try {
    const { data } = await api.post("/cart/remove", null, {
      params: { item_id: itemId, qty: n },
    });
    return data;
  } catch (_) {
    // Fallback A: POST /cart/remove (no qty) repeated
    for (let i = 0; i < n; i += 1) {
      try {
        await api.post("/cart/remove", null, { params: { item_id: itemId } });
      } catch (e2) {
        // Fallback B: DELETE /cart/remove
        try {
          await api.delete("/cart/remove", { params: { item_id: itemId } });
        } catch (e3) {
          // Fallback C: DELETE /cart/item
          await api.delete("/cart/item", { params: { item_id: itemId } });
        }
      }
    }
    return { ok: true };
  }
}

/** Clear the entire cart */
export async function clear() {
  try {
    const { data } = await api.delete("/cart/clear");
    return data;
  } catch {
    const { data } = await api.post("/cart/clear");
    return data;
  }
}

/** Set absolute quantity using delta math (never remove-all then re-add). */
export async function setQuantity(itemId, newQty, currentQty = 0) {
  const target = Math.max(0, Number(newQty) || 0);
  const cur = Math.max(0, Number(currentQty) || 0);
  const delta = target - cur;

  if (delta === 0) return { ok: true };
  if (delta > 0) return add(itemId, delta);
  return dec(itemId, -delta);
}
