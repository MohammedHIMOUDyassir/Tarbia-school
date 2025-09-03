import { UserRole } from '@/shared/types/auth';

export const DEMO_ACCOUNTS = [
  {
    id: '1',
    email: 'admin@tarbia.edu',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // "password"
    name: 'Admin User',
    role: UserRole.ADMIN
  },
  {
    id: '2',
    email: 'teacher@tarbia.edu',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // "password"
    name: 'Teacher User',
    role: UserRole.TEACHER
  },
  {
    id: '3',
    email: 'student@tarbia.edu',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // "password"
    name: 'Student User',
    role: UserRole.STUDENT
  }
] as const;

export const DEMO_PASSWORD = 'password';
