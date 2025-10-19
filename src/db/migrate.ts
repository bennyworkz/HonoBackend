import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { initEnv, getEnvironment, Environment } from '../utils/env.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const main = async () => {
  // Get environment from command line args or default
  const envArg = process.argv[2] as Environment | undefined;
  const env = initEnv(envArg);
  const currentEnv = getEnvironment();
  
  console.log(`Running migrations for ${currentEnv} environment`);
  
  const connectionString = env.DATABASE_URL;
  
  if (!connectionString) {
    throw new Error('DATABASE_URL is not defined');
  }

  // For migrations
  const migrationClient = postgres(connectionString, { max: 1 });
  
  try {
    await migrate(drizzle(migrationClient), {
      migrationsFolder: join(dirname(__dirname), '../drizzle/migrations'),
    });
    
    console.log('Migrations completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

main();