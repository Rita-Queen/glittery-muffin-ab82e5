async function apiPost(action, payload = {}) {
  const res = await fetch(`${API_BASE}?action=${encodeURIComponent(action)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  return await res.json();
}

async function studentLoginRequest(email, studentNo) {
  return apiPost("studentLogin", { email, studentNo });
}

async function loginAndInitRequest(username, password) {
  return apiPost("loginAndInit", { username, password });
}