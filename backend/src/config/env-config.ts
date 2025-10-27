import { getEnv } from "../utils/get-env";

export const ENV = {
    NODE_ENV: getEnv("NODE_ENV", "development"),
    PORT: getEnv("PORT", "8000"),
    MONGO_URL: getEnv("this is mongo url"),
    JWT_SECRET: getEnv("JWT_SECRET", "your jwt token"),
    JWT_EXPIRES_IN: getEnv("JWT_EXPIRES_IN", "15min"),
    FRONTEND_ORIGIN: getEnv("FRONTEND_ORIGIN", "http://localhost:5173"),
} as const;
