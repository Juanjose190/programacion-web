import { Request, Response, NextFunction } from 'express';
import { IGetStudentBooksUseCase } from '../../domain/interfaces';

export class StudentController {
    constructor(private readonly getStudentBooks: IGetStudentBooksUseCase) { }

    handleGetMySpace = (req: Request, res: Response, next: NextFunction): void => {
        try {
            const userId = req.user!.userId;
            const books = this.getStudentBooks.execute(userId);

            res.status(200).json({
                success: true,
                data: {
                    message: `Bienvenido a tu espacio, estudiante.`,
                    totalBorrowed: books.length,
                    borrowedBooks: books.map((b) => ({
                        id: b.id,
                        title: b.title,
                        author: b.author,
                        isbn: b.isbn,
                    })),
                },
            });
        } catch (error) {
            next(error);
        }
    };
}
