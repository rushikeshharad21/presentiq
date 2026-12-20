import { parseEnv } from "./parseEnv";

export const config = parseEnv(import.meta.env);
