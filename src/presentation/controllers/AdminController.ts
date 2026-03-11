import { Request, Response, NextFunction } from 'express';
import { IGetAdminDashboardUseCase } from '../../domain/interfaces';

export class AdminController {
    constructor(private readonly getDashboard: IGetAdminDashboardUseCase) { }

    handleGetDashboard = (_req: Request, res: Response, next: NextFunction): void => {
        try {
            const data = this.getDashboard.execute();
            const borrowedCount = data.books.filter((b) => b.borrowedBy !== null).length;

            res.status(200).json({
                success: true,
                data: {
                    message: 'Panel de administración — Biblioteca Segura',
                    statistics: {
                        totalBooks: data.books.length,
                        borrowedBooks: borrowedCount,
                        availableBooks: data.books.length - borrowedCount,
                        activeSessions: data.activeSessionCount,
                    },
                    inventory: data.books.map((b) => ({
                        id: b.id,
                        title: b.title,
                        author: b.author,
                        isbn: b.isbn,
                        status: b.borrowedBy ? 'prestado' : 'disponible',
                        borrowedBy: b.borrowedBy,
                    })),
                },
            });
        } catch (error) {
            next(error);
        }
    };
}
