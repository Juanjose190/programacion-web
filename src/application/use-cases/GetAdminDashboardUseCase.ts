import { IGetAdminDashboardUseCase, IBookRepository, ISessionRepository } from '../../domain/interfaces';
import { Book } from '../../domain/entities';

export interface AdminDashboardData {
    readonly totalBooks: number;
    readonly borrowedBooks: number;
    readonly availableBooks: number;
    readonly activeSessions: number;
    readonly books: Book[];
}

export class GetAdminDashboardUseCase implements IGetAdminDashboardUseCase {
    constructor(
        private readonly bookRepo: IBookRepository,
        private readonly sessionRepo: ISessionRepository
    ) { }

    execute(): { books: Book[]; activeSessionCount: number } {
        const books = this.bookRepo.findAll();
        const activeSessionCount = this.sessionRepo.getActiveSessionCount();

        return { books, activeSessionCount };
    }
}
