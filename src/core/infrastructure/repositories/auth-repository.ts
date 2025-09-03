import { IAuthRepository } from '@/core/domain/repositories/auth-repository.interface';
import { User, AuthCredentials } from '@/shared/types/auth';
import { DEMO_ACCOUNTS } from '@/shared/constants/demo-accounts';
import bcrypt from 'bcryptjs';

export class InMemoryAuthRepository implements IAuthRepository {
  private users = DEMO_ACCOUNTS;

  async authenticate(credentials: AuthCredentials): Promise<User | null> {
    const user = this.users.find(u => u.email === credentials.email);
    
    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
    
    if (!isPasswordValid) {
      return null;
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    };
  }

  async getUserById(id: string): Promise<User | null> {
    const user = this.users.find(u => u.id === id);
    return user ? {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    } : null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = this.users.find(u => u.email === email);
    return user ? {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    } : null;
  }
}
