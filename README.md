# Tarbia School - Learning Management System

A comprehensive school management system built with Next.js, featuring role-based authentication for administrators, teachers, and students. The application follows Clean Architecture principles and SOLID design patterns.

## Features

- 🔐 **Secure Authentication**: Email and password-based authentication using NextAuth.js
- 👥 **Role-Based Access**: Different dashboards for admin, teacher, and student roles
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS
- ⚡ **Fast Performance**: Built with Next.js 14 and React 18
- 🔒 **Protected Routes**: Middleware-based route protection
- 📱 **Mobile Responsive**: Works seamlessly on all devices
- 🏗️ **Clean Architecture**: Follows SOLID principles and Clean Architecture patterns
- 🛡️ **Type Safety**: Full TypeScript implementation

## Browser Support

- **Chrome** ≥ 100
- **Firefox** ≥ 100
- **Edge** ≥ 100
- **Safari** ≥ 14

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Password Hashing**: bcryptjs
- **Development**: ESLint, TypeScript
- **Architecture**: Clean Architecture, SOLID Principles

## Architecture Overview

The application follows Clean Architecture principles with clear separation of concerns:

```
src/
├── core/                           # Core business logic
│   ├── domain/                     # Domain layer (entities, interfaces)
│   │   ├── repositories/          # Repository interfaces
│   │   └── services/              # Service interfaces
│   ├── application/               # Application layer (use cases)
│   │   └── use-cases/             # Business use cases
│   └── infrastructure/            # Infrastructure layer (implementations)
│       ├── repositories/          # Repository implementations
│       └── services/              # Service implementations
├── shared/                        # Shared utilities and types
│   ├── types/                     # TypeScript type definitions
│   ├── utils/                     # Utility functions
│   └── constants/                 # Application constants
├── features/                      # Feature modules
│   ├── auth/                      # Authentication feature
│   └── dashboard/                 # Dashboard feature
├── components/                    # Reusable components
│   ├── ui/                        # UI components
│   └── layout/                    # Layout components
└── app/                           # Next.js app router
    ├── api/                       # API routes
    ├── auth/                      # Auth pages
    └── dashboard/                 # Dashboard pages
```

## SOLID Principles Implementation

### Single Responsibility Principle (SRP)
- Each class has a single responsibility
- Use cases handle specific business operations
- Components are focused on specific UI concerns

### Open/Closed Principle (OCP)
- Repository interfaces allow for different implementations
- Service interfaces enable extensibility
- UI components accept props for customization

### Liskov Substitution Principle (LSP)
- Repository implementations are interchangeable
- Service implementations can be swapped
- UI components maintain consistent interfaces

### Interface Segregation Principle (ISP)
- Small, focused interfaces
- Specific interfaces for different concerns
- No forced dependencies on unused methods

### Dependency Inversion Principle (DIP)
- High-level modules depend on abstractions
- Low-level modules implement interfaces
- Dependency injection through constructors

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tarbia-school
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Accounts

The application comes with pre-configured demo accounts for testing:

### Admin Account
- **Email**: admin@tarbia.edu
- **Password**: password
- **Role**: Administrator
- **Features**: User management, system settings, reports & analytics

### Teacher Account
- **Email**: teacher@tarbia.edu
- **Password**: password
- **Role**: Teacher
- **Features**: Class management, grade management, student progress tracking

### Student Account
- **Email**: student@tarbia.edu
- **Password**: password
- **Role**: Student
- **Features**: Course viewing, grade checking, assignment tracking

## Project Structure

```
src/
├── core/
│   ├── domain/
│   │   ├── repositories/
│   │   │   └── auth-repository.interface.ts
│   │   └── services/
│   │       └── auth-service.interface.ts
│   ├── application/
│   │   └── use-cases/
│   │       └── auth/
│   │           └── sign-in.use-case.ts
│   └── infrastructure/
│       ├── repositories/
│       │   └── auth-repository.ts
│       └── services/
│           └── next-auth.service.ts
├── shared/
│   ├── types/
│   │   ├── auth.ts
│   │   ├── next-auth.d.ts
│   │   └── index.ts
│   ├── utils/
│   │   └── validation.ts
│   └── constants/
│       ├── routes.ts
│       └── demo-accounts.ts
├── components/
│   └── ui/
│       ├── Button.tsx
│       └── Input.tsx
└── app/
    ├── api/auth/[...nextauth]/route.ts
    ├── auth/signin/page.tsx
    ├── dashboard/page.tsx
    ├── layout.tsx
    ├── page.tsx
    └── providers.tsx
```

## Authentication Flow

1. **Sign In**: Users visit `/auth/signin` to authenticate
2. **Validation**: Credentials are validated using domain services
3. **Authentication**: Use cases handle business logic
4. **Session**: Upon successful authentication, a JWT session is created
5. **Redirect**: Users are redirected to their role-specific dashboard
6. **Protection**: Protected routes are guarded by middleware

## Role-Based Features

### Administrator Dashboard
- User management interface
- System configuration settings
- Comprehensive reports and analytics
- School-wide policy management

### Teacher Dashboard
- Class schedule management
- Grade entry and management
- Student progress tracking
- Assignment creation and management

### Student Dashboard
- Course schedule viewing
- Grade checking
- Assignment tracking
- Academic progress monitoring

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

## Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Sessions**: Secure session management with JSON Web Tokens
- **Route Protection**: Middleware-based authentication checks
- **CSRF Protection**: Built-in CSRF protection with NextAuth.js
- **Input Validation**: Client and server-side validation
- **Type Safety**: Full TypeScript implementation

## Code Quality

- **ESLint**: Code linting and formatting
- **TypeScript**: Static type checking
- **SOLID Principles**: Clean, maintainable code structure
- **Clean Architecture**: Separation of concerns
- **Component Reusability**: Modular UI components

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following SOLID principles
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the GitHub repository.
