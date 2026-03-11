import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../domain/errors';

export function errorHandler(
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
): void {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({
            success: false,
            error: {
                message: err.message,
                statusCode: err.statusCode,
            },
        });
        return;
    }

    console.error('Error inesperado:', err);

    res.status(500).json({
        success: false,
        error: {
            message: 'Error interno del servidor.',
            statusCode: 500,
        },
    });
}
