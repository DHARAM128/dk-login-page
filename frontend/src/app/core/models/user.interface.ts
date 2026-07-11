export interface User {
  id: string;
  username: string;
  token?: string;
}

export interface AuthResponse {
  user: User;
  message: string;
}
