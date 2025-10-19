# HonoBackend - Node.js Backend with Hono, Drizzle ORM, and PostgreSQL

A production-ready Node.js backend with Hono, Drizzle ORM, PostgreSQL, and OpenAPI documentation. Supports multiple environments with environment-specific configurations.

## Features

- TypeScript for type safety
- Hono framework with OpenAPI documentation
- PostgreSQL database with Drizzle ORM
- JWT authentication with httpOnly cookies
- Clean architecture with SOLID principles
- Zod schema validation
- Multi-environment support (local, dev, prod)
- Environment-specific database configurations

## Prerequisites

- Node.js (v16+)
- pnpm
- PostgreSQL database

## Setup

1. Clone the repository
2. Install dependencies:
   ```
   pnpm install
   ```
3. Set up environment files:
   - `.env.local` for local development
   - `.env.dev` for development environment
   - `.env.prod` for production environment

   Each file should contain:
   ```
   NODE_ENV=local|dev|prod
   DATABASE_URL=postgres://user:password@localhost:5432/HonoBackend_local|dev|prod
   JWT_SECRET=your-secret-key-here
   JWT_EXPIRES_IN=1d
   PORT=3000
   ```

4. Run database migrations for your environment:
   ```
   pnpm db:migrate:local  # For local environment
   pnpm db:migrate:dev    # For development environment
   pnpm db:migrate:prod   # For production environment
   ```

5. Start the server for your environment:
   ```
   pnpm dev:local  # For local development with hot reload
   pnpm dev:dev    # For development environment with hot reload
   pnpm start:prod # For production environment
   ```

## Environment Configuration

The project uses a robust environment configuration system:

- Environment variables are validated using Zod
- Each environment (local, dev, prod) has its own configuration file
- Database connections are automatically configured based on the environment
- Migrations can be run against specific environment databases

## API Endpoints

### User Module

- `POST /api/v1/users/signup` - Register a new user
  - Body: `{ "email": "user@example.com", "password": "password", "name": "User Name" }`

- `POST /api/v1/users/signin` - Login a user
  - Body: `{ "email": "user@example.com", "password": "password" }`

- `POST /api/v1/users/logout` - Logout a user (protected route)

## Documentation

API documentation is available at:
- Swagger UI: `/doc`
- OpenAPI JSON: `/api/doc`

## Scripts

- `pnpm dev:local` - Start local development server with hot reload
- `pnpm dev:dev` - Start development server with hot reload
- `pnpm build` - Build for production
- `pnpm start:local` - Start local server
- `pnpm start:dev` - Start development server
- `pnpm start:prod` - Start production server
- `pnpm db:generate` - Generate database migrations
- `pnpm db:migrate:local` - Run migrations for local environment
- `pnpm db:migrate:dev` - Run migrations for development environment
- `pnpm db:migrate:prod` - Run migrations for production environment
- `pnpm db:studio` - Open Drizzle Studio to manage database

## Project Structure

```
├── .env                # Default environment file
├── .env.local          # Local environment configuration
├── .env.dev            # Development environment configuration
├── .env.prod           # Production environment configuration
├── .gitignore
├── README.md
├── drizzle.config.ts   # Drizzle ORM configuration
├── drizzle/
│   ├── migrations/     # Database migrations
│   │   ├── *.sql       # Migration SQL files
│   │   └── meta/       # Migration metadata
│   └── schema/         # Database schema definitions
│       ├── index.ts    # Schema exports
│       └── users.ts    # User schema definition
├── package.json
├── pnpm-lock.yaml
├── src/
│   ├── db/             # Database configuration
│   │   ├── index.ts    # Database connection setup
│   │   └── migrate.ts  # Migration utility
│   ├── index.ts        # Application entry point
│   ├── middleware/     # Middleware functions
│   │   └── auth.ts     # Authentication middleware
│   ├── repositories/   # Data access layer
│   │   └── userRepository.ts
│   ├── routes/         # API routes
│   │   └── v1/         # API version 1
│   ├── services/       # Business logic layer
│   │   └── userService.ts
│   ├── types/          # TypeScript type definitions
│   └── utils/          # Utility functions
│       ├── env.ts      # Environment validator
│       └── errors.ts   # Error handling utilities
└── tsconfig.json
```

## Database Management

The project uses Drizzle ORM for database operations:

- Schema definitions are in `drizzle/schema/`
- Migrations are stored in `drizzle/migrations/`
- Each environment has its own database URL in its respective `.env.*` file
- Run migrations for a specific environment using the corresponding script

## Environment-Specific Development

To work with different environments:

1. **Local Development**:
   ```
   pnpm dev:local
   ```
   Uses `.env.local` configuration, ideal for local development and testing.

2. **Development Environment**:
   ```
   pnpm dev:dev
   ```
   Uses `.env.dev` configuration, suitable for shared development environments.

3. **Production Environment**:
   ```
   pnpm start:prod
   ```
   Uses `.env.prod` configuration, optimized for production deployment.

Each environment can have its own database, allowing for isolated development and testing.