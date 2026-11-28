import api from "./api";

export async function getTags() {
  const response = await api.get("/tags/");
  return response.data;
}