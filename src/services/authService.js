const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/auth`;


async function authRequest(url, body) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (res.ok && data.token) {
      return { ok: true, token: data.token, user: data.user };
    }
    return { ok: false, error: data.message || "Something went wrong." };
  } catch {
    return { ok: false, error: "Unable to connect to server. Please try again." };
  }
}

export function loginApi(credentials) {
  return authRequest(`${BASE_URL}/login`, credentials);
}

export function signupApi(credentials) {
  return authRequest(`${BASE_URL}/signup`, credentials);
}
