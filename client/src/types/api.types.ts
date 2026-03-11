export enum Role {
    ADMIN = 'admin',
    STUDENT = 'student',
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export interface ApiError {
    success: false;
    error: {
        message: string;
        statusCode: number;
    };
}

export interface LoginStep1Response {
    message: string;
    expiresInSeconds: number;
}

export interface LoginStep2Response {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
    expiresIn: string;
}

export interface RefreshTokenResponse {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
    expiresIn: string;
}

export interface BookDto {
    id: string;
    title: string;
    author: string;
    isbn: string;
}

export interface StudentSpaceData {
    message: string;
    totalBorrowed: number;
    borrowedBooks: BookDto[];
}

export interface InventoryItem {
    id: string;
    title: string;
    author: string;
    isbn: string;
    status: 'prestado' | 'disponible';
    borrowedBy: string | null;
}

export interface DashboardStatistics {
    totalBooks: number;
    borrowedBooks: number;
    availableBooks: number;
    activeSessions: number;
}

export interface AdminDashboardData {
    message: string;
    statistics: DashboardStatistics;
    inventory: InventoryItem[];
}

export interface JwtPayloadClient {
    sub: string;
    role: Role;
    iat: number;
    exp: number;
}
