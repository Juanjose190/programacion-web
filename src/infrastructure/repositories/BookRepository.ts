import { Book } from '../../domain/entities';
import { IBookRepository } from '../../domain/interfaces';

export class BookRepository implements IBookRepository {
    private readonly books: Book[] = [
        {
            id: 'book_001',
            title: 'Clean Code',
            author: 'Robert C. Martin',
            isbn: '978-0132350884',
            borrowedBy: 'usr_student_001',
        },
        {
            id: 'book_002',
            title: 'Design Patterns',
            author: 'Gang of Four',
            isbn: '978-0201633610',
            borrowedBy: 'usr_student_001',
        },
        {
            id: 'book_003',
            title: 'The Pragmatic Programmer',
            author: 'Andrew Hunt & David Thomas',
            isbn: '978-0135957059',
            borrowedBy: null,
        },
        {
            id: 'book_004',
            title: 'Refactoring',
            author: 'Martin Fowler',
            isbn: '978-0134757599',
            borrowedBy: null,
        },
        {
            id: 'book_005',
            title: 'Domain-Driven Design',
            author: 'Eric Evans',
            isbn: '978-0321125217',
            borrowedBy: null,
        },
        {
            id: 'book_006',
            title: 'Structure and Interpretation of Computer Programs',
            author: 'Harold Abelson & Gerald Jay Sussman',
            isbn: '978-0262510875',
            borrowedBy: 'usr_student_001',
        },
    ];

    findAll(): Book[] {
        return [...this.books];
    }

    findById(id: string): Book | undefined {
        return this.books.find((b) => b.id === id);
    }

    findByBorrowedUserId(userId: string): Book[] {
        return this.books.filter((b) => b.borrowedBy === userId);
    }
}
