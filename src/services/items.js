import api from "../lib/api";
export async function list(params) { const { data } = await api.get("/items", { params }); return data; }
export async function create(body){ const {data}=await api.post("/items", body); return data; }
export async function update(id, body){ const {data}=await api.put(`/items/${id}`, body); return data; }
export async function remove(id){ const {data}=await api.delete(`/items/${id}`); return data; }
