
const API_BASE_URL = "http://127.0.0.1:8000";

export async function loginUser(username, password) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data.detail ||
      data.non_field_errors?.[0] ||
      "Login failed. Check your credentials and try again.";

    throw new Error(message);
  }

  if (!data.access || !data.refresh) {
    throw new Error("The login response did not contain JWT tokens.");
  }

  sessionStorage.setItem("nestly_access", data.access);
  sessionStorage.setItem("nestly_refresh", data.refresh);

  return data;
}

export function logoutUser() {
  sessionStorage.removeItem("nestly_access");
  sessionStorage.removeItem("nestly_refresh");
}

export function getAccessToken() {
  return sessionStorage.getItem("nestly_access");
}
