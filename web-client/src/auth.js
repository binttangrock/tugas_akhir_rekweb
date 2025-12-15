import api from "./api/axios";

export async function login(email, password) {
  const res = await api.post("/login", { email, password });
  localStorage.setItem("token", res.data.token);
  localStorage.setItem("user", JSON.stringify(res.data.user || {}));
  return res.data;
}

export function logoutLocal() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function isLoggedIn() {
  return !!localStorage.getItem("token");
}

export async function logoutServer() {
  try {
    await api.post("/logout");
  } catch (e) {
    // ignore
  }
  logoutLocal();
}
