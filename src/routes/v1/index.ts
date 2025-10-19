import { OpenAPIHono } from '@hono/zod-openapi';
import { Scalar } from '@scalar/hono-api-reference';
import userRouter from './users/index.js';

const v1Router = new OpenAPIHono();

// Register routes
v1Router.route('/users', userRouter);

// OpenAPI documentation
v1Router.doc('/openapi', {
  openapi: '3.0.0',
  info: {
    version: '1.0.0',
    title: 'HBB3 API',
    description: 'API documentation for the HBB3 application',
  },
  servers: [
    {
      url: '/api/v1',
      description: 'API server',
    },
  ],
  tags: [
    {
      name: 'users',
      description: 'User related endpoints',
      'x-displayName': 'Users',
    },
  ],
});

// API Documentation UI
v1Router.get(
  '/docs',
  Scalar({
    pageTitle: 'API Documentation',
    sources: [
      { url: '/api/v1/openapi', title: 'API' },
    ],
  })
);

// Health check within API
v1Router.get('/health', (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

export default v1Router;