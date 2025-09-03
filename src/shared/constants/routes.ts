export const ROUTES = {
  HOME: '/',
  AUTH: {
    SIGNIN: '/auth/signin',
    SIGNOUT: '/api/auth/signout'
  },
  DASHBOARD: '/dashboard',
  API: {
    AUTH: '/api/auth'
  }
} as const;

export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD
] as const;
