import { config } from 'dotenv';
import { z } from 'zod';
import { join } from 'path';
import fs from 'fs';

// Define available environments
export type Environment = 'local' | 'dev' | 'prod';

// Get the current environment from NODE_ENV or default to 'local'
export const getEnvironment = (): Environment => {
  const env = process.env.NODE_ENV as Environment;
  if (env && ['local', 'dev', 'prod'].includes(env)) {
    return env;
  }
  return 'local';
};

// Load the appropriate .env file based on the environment
export const loadEnv = (env: Environment = getEnvironment()): void => {
  const envFile = `.env.${env}`;
  const defaultEnvFile = '.env';
  
  // Check if environment-specific file exists
  if (fs.existsSync(envFile)) {
    config({ path: envFile });
    console.log(`Loaded environment from ${envFile}`);
  } else if (fs.existsSync(defaultEnvFile)) {
    // Fallback to default .env file
    config();
    console.log(`Environment file ${envFile} not found, using default .env`);
  } else {
    console.warn('No environment file found');
  }
};

// Define environment schema with Zod
const envSchema = z.object({
  NODE_ENV: z.enum(['local', 'dev', 'prod']).optional().default('local'),
  PORT: z.string().transform(Number).pipe(z.number()).default(3000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_SECRET: z.string().min(1, 'JWT_SECRET is required'),
  JWT_EXPIRES_IN: z.string().default('1d'),
});

// Parse and validate environment variables
export const validateEnv = () => {
  const parsed = envSchema.safeParse(process.env);
  
  if (!parsed.success) {
    console.error('❌ Invalid environment variables:', parsed.error.flatten().fieldErrors);
    throw new Error('Invalid environment variables');
  }
  
  return parsed.data;
};

// Initialize environment
export const initEnv = (envArg: string | undefined) => {
  const env = getEnvironment();
  loadEnv(env);
  return validateEnv();
};

// Type for validated environment
export type ValidatedEnv = ReturnType<typeof validateEnv>;