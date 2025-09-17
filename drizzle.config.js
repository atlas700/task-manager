import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './src/drizzle/migrations',
  schema: './src/drizzle/schema.js',
  dialect: 'postgresql',
  dbCredentials: {
    // url: "postgresql://postgres:qwerty@localhost:5432/task_manager",
    url: "postgresql://neondb_owner:npg_Y29yHcixhsnq@ep-withered-hall-a1f3pmac-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  },
});
