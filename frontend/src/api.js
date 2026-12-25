const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
async function request(path, options = {}) {
  let response;
  try { response = await fetch(BASE + path, { ...options, headers: { "Content-Type": "application/json", ...options.headers } }); }
  catch { throw new Error("Cannot connect to backend. Check that the server is running."); }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
export const api = {
  list: params => { const q = new URLSearchParams(); Object.entries(params).forEach(([k,v]) => v && q.set(k,v)); return request("/items?" + q); },
  create: body => request("/items", { method:"POST", body:JSON.stringify(body) }),
  update: (id,body) => request("/items/"+id, { method:"PUT", body:JSON.stringify(body) }),
  remove: id => request("/items/"+id, { method:"DELETE" }),
  matches: id => request("/items/"+id+"/matches")
};