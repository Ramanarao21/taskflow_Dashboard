const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/tasks`;

function authHeaders(token) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getStatsApi(token) {
  const res = await fetch(`${BASE_URL}/stats`, { headers: authHeaders(token) });
  const data = await res.json();

  if (res.ok) return { ok: true, stats: data.data };
  return { ok: false, error: data.message || "Failed to load stats." };
}

export async function getTasksApi(token, { page = 1, limit = 9, status, search, sort } = {}) {
  const params = new URLSearchParams({ page, limit });
  if (status && status !== "All") params.set("status", status);
  if (search) params.set("search", search);
  if (sort) params.set("sort", sort);

  const res = await fetch(`${BASE_URL}?${params}`, { headers: authHeaders(token) });
  const data = await res.json();
  if (res.ok) return { ok: true, tasks: data.data, pagination: data.pagination };
  return { ok: false, error: data.message || "Failed to load tasks." };
}

export async function createTaskApi(token, { title, description, status }) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ title, description, status }),
  });
  const data = await res.json();
  if (res.ok) return { ok: true, task: data.data };
  return { ok: false, error: data.message || "Failed to create task." };
}

export async function deleteTaskApi(token, id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
  const data = await res.json();
  if (res.ok) return { ok: true };
  return { ok: false, error: data.message || "Failed to delete task." };
}

export async function updateTaskApi(token, id, fields) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(fields),
  });
  const data = await res.json();
  if (res.ok) return { ok: true, task: data.data };
  return { ok: false, error: data.message || "Failed to update task." };
}

export async function completeTaskApi(token, id) {
  const res = await fetch(`${BASE_URL}/${id}/complete`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (res.ok) return { ok: true };
  return { ok: false, error: data.message || "Failed to mark task as completed." };
}
