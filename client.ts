import axios, { AxiosError } from "axios";

export const TOKEN_KEY = "myroot_token";

export const api = axios.create({ baseURL: "/api" });

// Every request carries the JWT, if we have one.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// An expired or invalid token sends the user back to the login page.
api.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    if (
      error.response?.status === 401 &&
      !error.config?.url?.startsWith("/auth/")
    ) {
      localStorage.removeItem(TOKEN_KEY);
      window.location.assign("/login");
    }
    return Promise.reject(error);
  },
);

// Turns any API error into one readable message.
export function errorText(err: unknown): string {
  const errors = (
    err as AxiosError<{ errors?: string[] | Record<string, string[]> }>
  )?.response?.data?.errors;
  if (Array.isArray(errors)) return errors.join(" ");
  if (errors && typeof errors === "object")
    return Object.values(errors).flat().join(" ");
  return "Something went wrong. Please try again.";
}
