import { IAuthService } from '@/core/domain/services/auth-service.interface';
import { User, AuthCredentials, AuthError } from '@/shared/types/auth';
import { signIn, signOut, getSession } from 'next-auth/react';

export class NextAuthService implements IAuthService {
  async signIn(credentials: AuthCredentials): Promise<{ user: User | null; error: AuthError | null }> {
    try {
      const result = await signIn('credentials', {
        email: credentials.email,
        password: credentials.password,
        redirect: false,
      });

      if (result?.error) {
        return {
          user: null,
          error: {
            message: 'Invalid email or password',
            code: 'INVALID_CREDENTIALS'
          }
        };
      }

      const session = await getSession();
      return {
        user: session?.user as User || null,
        error: null
      };
    } catch (error) {
      return {
        user: null,
        error: {
          message: 'Authentication failed',
          code: 'AUTH_ERROR'
        }
      };
    }
  }

  async signOut(): Promise<void> {
    await signOut({ callbackUrl: '/auth/signin' });
  }

  async getCurrentUser(): Promise<User | null> {
    const session = await getSession();
    return session?.user as User || null;
  }

  async isAuthenticated(): Promise<boolean> {
    const session = await getSession();
    return !!session?.user;
  }
}
