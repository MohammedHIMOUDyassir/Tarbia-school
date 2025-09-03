import { IAuthService } from '@/core/domain/services/auth-service.interface';
import { AuthCredentials, AuthError } from '@/shared/types/auth';
import { validateCredentials } from '@/shared/utils/validation';

export class SignInUseCase {
  constructor(private readonly authService: IAuthService) {}

  async execute(credentials: AuthCredentials): Promise<{ success: boolean; error?: AuthError }> {
    // Validation des données d'entrée
    const validation = validateCredentials(credentials.email, credentials.password);
    
    if (!validation.isValid) {
      return {
        success: false,
        error: {
          message: validation.errors.join(', '),
          code: 'VALIDATION_ERROR'
        }
      };
    }

    try {
      const result = await this.authService.signIn(credentials);
      
      if (result.error) {
        return {
          success: false,
          error: result.error
        };
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: {
          message: 'An unexpected error occurred',
          code: 'UNKNOWN_ERROR'
        }
      };
    }
  }
}
