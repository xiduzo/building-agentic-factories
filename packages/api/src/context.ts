import type { Session } from "@factories/auth";
import type { Database } from "@factories/db";

export interface Context {
  db: Database;
  session: Session | null;
}
