export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;

    constructor(message: string, statusCode: number, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class AuthenticationError extends AppError {
    constructor(message = 'Credenciales inválidas') {
        super(message, 401);
    }
}

export class AuthorizationError extends AppError {
    constructor(message = 'No tienes permisos para acceder a este recurso') {
        super(message, 403);
    }
}

export class ValidationError extends AppError {
    constructor(message: string) {
        super(message, 400);
    }
}

export class TokenExpiredError extends AppError {
    constructor(message = 'El token ha expirado') {
        super(message, 401);
    }
}

export class OtpExpiredError extends AppError {
    constructor(message = 'El código OTP ha expirado o es inválido') {
        super(message, 401);
    }
}

export class NotFoundError extends AppError {
    constructor(message = 'Recurso no encontrado') {
        super(message, 404);
    }
}
