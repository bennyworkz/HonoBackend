import { serve } from '@hono/node-server';
import { OpenAPIHono } from '@hono/zod-openapi';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';
import * as dotenv from 'dotenv';
import v1Router from './routes/v1/index.js';
import { errorHandler } from './utils/errors.js';

dotenv.config();

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

// Create Hono app
const app = new OpenAPIHono();

// Apply middleware
app.use('*', logger());
app.use('*', prettyJSON());
app.use('*', cors());

// Apply error handler
errorHandler(app);

// API routes
app.route('/api/v1', v1Router);

// Main documentation redirect
app.get('/docs', (c) => c.redirect('/api/v1/docs'));

// Start server
console.log(`Server is running on port ${PORT}`);
serve({
  fetch: app.fetch,
  port: PORT,
});