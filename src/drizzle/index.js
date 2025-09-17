import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export const db = drizzle(
  "postgresql://neondb_owner:npg_Y29yHcixhsnq@ep-withered-hall-a1f3pmac-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  {
    schema: schema,
  }
);
