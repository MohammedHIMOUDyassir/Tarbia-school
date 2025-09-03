import { User, AuthCredentials, AuthError } from '@/shared/types/auth';

export interface IAuthService {
  signIn(credentials: AuthCredentials): Promise<{ user: User | null; error: AuthError | null }>;
  signOut(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
  isAuthenticated(): Promise<boolean>;
}
