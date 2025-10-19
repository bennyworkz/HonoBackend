import { z } from 'zod';
import { createRoute } from '@hono/zod-openapi';
import { openApiErrorResponses } from '../../../utils/errors.js';

// User schemas
export const userSchema = z.object({
  id: z.number(),
  email: z.email().openapi({
    description: 'User email address',
    example: 'user@example.com',
  }),
  name: z.string().openapi({
    description: 'User name',
    example: 'John Doe',
  }),
  createdAt: z.date().openapi({
    description: 'User creation timestamp',
    example: '2023-01-01T00:00:00Z',
  }),
  updatedAt: z.date().openapi({
    description: 'User last update timestamp',
    example: '2023-01-01T00:00:00Z',
  }),
});

export const userResponseSchema = z.object({
  user: userSchema,
  token: z.string().openapi({
    description: 'JWT token for authentication',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  }),
});

// Signup route
export const signupSchema = z.object({
  email: z.email().openapi({
    description: 'User email address',
    example: 'user@example.com',
  }),
  password: z.string().min(6).openapi({
    description: 'User password',
    example: 'password123',
  }),
  name: z.string().min(2).openapi({
    description: 'User name',
    example: 'John Doe',
  }),
});

export const signupRoute = createRoute({
  method: 'post',
  tags: ['users'],
  path: '/signup',
  request: {
    body: {
      content: {
        'application/json': {
          schema: signupSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'User created successfully',
      content: {
        'application/json': {
          schema: userResponseSchema,
        },
      },
    },
    ...openApiErrorResponses,
  },
});

// Signin route
export const signinSchema = z.object({
  email: z.email().openapi({
    description: 'User email address',
    example: 'user@example.com',
  }),
  password: z.string().min(6).openapi({
    description: 'User password',
    example: 'password123',
  }),
});

export const signinRoute = createRoute({
  method: 'post',
  tags: ['users'],
  path: '/signin',
  request: {
    body: {
      content: {
        'application/json': {
          schema: signinSchema,
        },
      },
    },
  },
  responses: {
    200: {
      description: 'User signed in successfully',
      content: {
        'application/json': {
          schema: userResponseSchema,
        },
      },
    },
    ...openApiErrorResponses,
  },
});

// Logout route
export const logoutRoute = createRoute({
  method: 'post',
  tags: ['users'],
  path: '/logout',
  security: [{ cookieAuth: [] }],
  responses: {
    200: {
      description: 'User logged out successfully',
      content: {
        'application/json': {
          schema: z.object({
            message: z.string(),
          }),
        },
      },
    },
    ...openApiErrorResponses,
  },
});