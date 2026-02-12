
export type UserRole = 'admin' | 'editor' | 'user';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  full_name?: string;
  created_at: string;
}

export type AuthView = 'sign-in' | 'sign-up' | 'forgot-password' | 'reset-password' | 'dashboard';
