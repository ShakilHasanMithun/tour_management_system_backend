import dotenv from "dotenv"

dotenv.config();

interface EnvConfig {
    PORT: string,
    DB_URL: string,
    NODE_ENV: 'development' | 'production',
    JWT_ACCESS_SECRET: string,
    JWT_ACCESS_EXPIRES: string,
    BCRYPT_SALT_ROUND: string,
    SUPER_ADMIN_EMAIL: string,
    SUPER_ADMIN_PASSWORD: string,
    JWT_REFRESH_SECRET: string;
    JWT_REFRESH_EXPIRES: string;
}

const loadEnvVariables = (): EnvConfig => {
    const requiredEnvVariables: string[] = ["PORT", "DB_URL", "Node_ENV", "JWT_ACCESS_SECRET", "JWT_ACCESS_EXPIRES", "BCRYPT_SALT_ROUND", "SUPER_ADMIN_EMAIL", "SUPER_ADMIN_PASSWORD", "JWT_REFRESH_SECRET", "JWT_REFRESH_EXPIRES"];

    requiredEnvVariables.forEach(key => {
        if(!process.env[key]){
            throw new Error(`Missing Environment Variables ${key}`)
        }
    })
    return {
    PORT: process.env.PORT as string,
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    DB_URL: process.env.DB_URL!,
    NODE_ENV: process.env.NODE_ENV as 'development' | 'production',
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET as string, // if you don't write as string here it will show error.
    JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES as string, // if you don't write as string here it will show error.
    BCRYPT_SALT_ROUND: process.env.BCRYPT_SALT_ROUND as string, // if you don't write as string here it will show error.
    SUPER_ADMIN_EMAIL: process.env.SUPER_ADMIN_EMAIL as string,
    SUPER_ADMIN_PASSWORD: process.env.SUPER_ADMIN_PASSWORD as string,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET as string,
    JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES as string,
}
}

export const envVars = loadEnvVariables();