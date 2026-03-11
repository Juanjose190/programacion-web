import { Role } from './entities';

export interface TokenPair {
    readonly accessToken: string;
    readonly refreshToken: string;
}

export interface JwtPayload {
    readonly sub: string;
    readonly role: Role;
    readonly iat?: number;
    readonly exp?: number;
}

export interface LoginStep1Result {
    readonly message: string;
    readonly expiresInSeconds: number;
}

export type LoginStep2Result = TokenPair;

export type Result<T, E = Error> =
    | { readonly success: true; readonly data: T }
    | { readonly success: false; readonly error: E };

export interface LoginCredentials {
    readonly email: string;
    readonly password: string;
}

export interface OtpVerification {
    readonly email: string;
    readonly otp: string;
}

export interface AuthenticatedPayload {
    readonly userId: string;
    readonly role: Role;
}
