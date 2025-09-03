import { User, AuthCredentials } from '@/shared/types/auth';

export interface IAuthRepository {
  authenticate(credentials: AuthCredentials): Promise<User | null>;
  getUserById(id: string): Promise<User | null>;
  getUserByEmail(email: string): Promise<User | null>;
}
