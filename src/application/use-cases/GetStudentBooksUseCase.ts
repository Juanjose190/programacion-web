import { IGetStudentBooksUseCase, IBookRepository } from '../../domain/interfaces';
import { Book } from '../../domain/entities';

export class GetStudentBooksUseCase implements IGetStudentBooksUseCase {
    constructor(private readonly bookRepo: IBookRepository) { }

    execute(userId: string): Book[] {
        return this.bookRepo.findByBorrowedUserId(userId);
    }
}
