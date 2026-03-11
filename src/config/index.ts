import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function requireEnv(key: string): string {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Variable de entorno requerida no encontrada: ${key}`);
    }
    return value;
}

export const config = Object.freeze({
    port: parseInt(process.env['PORT'] || '3000', 10),
    nodeEnv: process.env['NODE_ENV'] || 'development',

    jwt: {
        secret: requireEnv('JWT_SECRET'),
        accessExpiration: process.env['JWT_ACCESS_EXPIRATION'] || '15s',
        refreshExpirationDays: parseInt(process.env['JWT_REFRESH_EXPIRATION_DAYS'] || '1', 10),
    },

    gmail: {
        user: requireEnv('GMAIL_USER'),
        appPassword: requireEnv('GMAIL_APP_PASSWORD'),
    },

    otp: {
        ttlSeconds: parseInt(process.env['OTP_TTL_SECONDS'] || '300', 10),
    },
});

export type AppConfig = typeof config;
