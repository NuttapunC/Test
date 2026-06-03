import { api } from "./client";

export async function getNow() {
  const { data } = await api.get("/now");
  return data;
}

export async function createNow(newnow) {
  const { data } = await api.post("/now", newnow);
  return data;
}

export async function updateNow({ id, ...body }) {
  const { data } = await api.patch(`/now/${id}`, body);
  return data;
}

export async function deleteNow(id) {
  const { data } = await api.delete(`/now/${id}`);
  return data;
}
