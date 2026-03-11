import { User, Session, Book, OtpRecord } from './entities';
import { TokenPair, JwtPayload, LoginStep1Result, LoginStep2Result } from './types';

export interface IRepository<T> {
    findAll(): T[];
    findById(id: string): T | undefined;
}

export interface IUserRepository extends IRepository<User> {
    findByEmail(email: string): User | undefined;
}

export interface ISessionRepository {
    save(session: Session): void;
    findByRefreshToken(token: string): Session | undefined;
    revokeByRefreshToken(token: string): boolean;
    revokeAllByUserId(userId: string): void;
    getActiveSessionCount(): number;
}

export interface IBookRepository extends IRepository<Book> {
    findByBorrowedUserId(userId: string): Book[];
}

export interface ICache<K, V> {
    set(key: K, value: V, ttlMs: number): void;
    get(key: K): V | undefined;
    delete(key: K): boolean;
    has(key: K): boolean;
}

export interface IOtpService {
    generateAndStore(userId: string): Promise<string>;
    validate(userId: string, otp: string): boolean;
}

export interface IMailService {
    sendOtp(to: string, otp: string, userName: string): Promise<void>;
}

export interface ITokenService {
    generateAccessToken(payload: JwtPayload): string;
    generateRefreshToken(): string;
    verifyAccessToken(token: string): JwtPayload;
}

export interface ILoginStep1UseCase {
    execute(email: string, password: string): Promise<LoginStep1Result>;
}

export interface ILoginStep2UseCase {
    execute(email: string, otp: string): Promise<LoginStep2Result>;
}

export interface IRefreshTokenUseCase {
    execute(refreshToken: string): TokenPair;
}

export interface IGetStudentBooksUseCase {
    execute(userId: string): Book[];
}

export interface IGetAdminDashboardUseCase {
    execute(): { books: Book[]; activeSessionCount: number };
}
