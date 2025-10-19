import type { Config } from 'drizzle-kit';
import * as dotenv from 'dotenv';
import { existsSync } from 'fs';

// Get environment from NODE_ENV or default to 'local'
const env = process.env.NODE_ENV || 'local';
const envFile = `.env.${env}`;

// Load environment-specific .env file if it exists, otherwise fall back to default .env
if (existsSync(envFile)) {
  console.log(`Loading environment from ${envFile}`);
  dotenv.config({ path: envFile });
} else {
  console.log('Using default .env file');
  dotenv.config();
}

export default {
  // schema: './src/db/schema.ts',
  // out: './src/db/migrations',
  schema: './drizzle/schema/*',        
  out: './drizzle/migrations',  
  // driver: 'pg',  
  dbCredentials: {
    url: process.env.DATABASE_URL || '',
  },
  dialect: 'postgresql',
} satisfies Config;
