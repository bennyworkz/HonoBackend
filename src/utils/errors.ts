import { OpenAPIHono } from '@hono/zod-openapi';
import { ContentfulStatusCode } from 'hono/utils/http-status';
import { z } from 'zod';

export class OpenStatusApiError extends Error {
  status: number;
  
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'OpenStatusApiError';
  }
}

export const errorResponseSchema = z.object({
  error: z.object({
    message: z.string(),
    status: z.number(),
  }),
});

export type ErrorResponse = z.infer<typeof errorResponseSchema>;

export const openApiErrorResponses = {
  400: {
    description: 'Bad Request',
    content: {
      'application/json': {
        schema: errorResponseSchema,
      },
    },
  },
  401: {
    description: 'Unauthorized',
    content: {
      'application/json': {
        schema: errorResponseSchema,
      },
    },
  },
  403: {
    description: 'Forbidden',
    content: {
      'application/json': {
        schema: errorResponseSchema,
      },
    },
  },
  404: {
    description: 'Not Found',
    content: {
      'application/json': {
        schema: errorResponseSchema,
      },
    },
  },
  500: {
    description: 'Internal Server Error',
    content: {
      'application/json': {
        schema: errorResponseSchema,
      },
    },
  },
};

export const errorHandler = (app: OpenAPIHono) => {
  app.onError((err, c) => {
    console.error('Error:', err);
    
    if (err instanceof OpenStatusApiError) {
      return c.json(
        { error: { message: err.message, status: err.status } },
        err.status as ContentfulStatusCode
      );
    }
    
    return c.json(
      { error: { message: 'Internal Server Error', status: 500 } },
      500
    );
  });
  
  return app;
};