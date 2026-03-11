export enum Role {
    ADMIN = 'admin',
    STUDENT = 'student',
}

export interface User {
    readonly id: string;
    readonly name: string;
    readonly email: string;
    readonly passwordHash: string;
    readonly role: Role;
}

export interface Session {
    readonly userId: string;
    readonly refreshToken: string;
    readonly expiresAt: Date;
    readonly createdAt: Date;
}

export interface OtpRecord {
    readonly userId: string;
    readonly otpHash: string;
    readonly expiresAt: Date;
}

export interface Book {
    readonly id: string;
    readonly title: string;
    readonly author: string;
    readonly isbn: string;
    readonly borrowedBy: string | null;
}
