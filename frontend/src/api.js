const configuredApiUrl =
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5000" : "");
const apiBaseUrl = configuredApiUrl.replace(/\/+$/, "");

export const apiUrl = (path) => {
  if (!apiBaseUrl) {
    throw new Error("VITE_API_URL must be set before using the backend API.");
  }

  return `${apiBaseUrl}/${path.replace(/^\/+/, "")}`;
};

export const authHeaders = () => {
  const token = sessionStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};
