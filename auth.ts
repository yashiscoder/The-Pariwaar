import { api } from "./client";
import type { AuthResponse, User } from "../types/auth";

export interface RegisterInput {
  fullName: string;
  familyName: string;
  username: string;
  password: string;
}

export const authApi = {
  login: (username: string, password: string) =>
    api
      .post<AuthResponse>("/auth/login", { username, password })
      .then((r) => r.data),
  register: (input: RegisterInput) =>
    api.post<AuthResponse>("/auth/register", input).then((r) => r.data),
  me: () => api.get<User>("/auth/me").then((r) => r.data),
};
