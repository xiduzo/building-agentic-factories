import { createAuth } from "@factories/auth";
import { createDb } from "@factories/db";
import { ENV } from "./env.server";

export const db = createDb(ENV);
export const auth = createAuth(ENV, db);
