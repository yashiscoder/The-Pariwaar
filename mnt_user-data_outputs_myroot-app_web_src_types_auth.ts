export interface User {
  id: number;
  fullName: string;
  username: string;
  role: "SuperAdmin" | "FamilyUser";
  familyId: number | null;
}

export interface AuthResponse {
  token: string;
  user: User;
}
