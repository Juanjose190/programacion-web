import bcrypt from 'bcryptjs';
import { User, Role } from '../../domain/entities';
import { IUserRepository } from '../../domain/interfaces';

export class UserRepository implements IUserRepository {
    private readonly users: User[];

    constructor() {
        const salt = bcrypt.genSaltSync(10);

        this.users = [
            {
                id: 'usr_admin_001',
                name: 'Administrador Biblioteca',
                email: 'juanbmusic8@gmail.com',
                passwordHash: bcrypt.hashSync('AdminPass123!', salt),
                role: Role.ADMIN,
            },
            {
                id: 'usr_student_001',
                name: 'Juan Estudiante',
                email: 'juanbmusic8@gmail.com',
                passwordHash: bcrypt.hashSync('StudentPass456!', salt),
                role: Role.STUDENT,
            },
        ];
    }

    findAll(): User[] {
        return [...this.users];
    }

    findById(id: string): User | undefined {
        return this.users.find((u) => u.id === id);
    }

    findByEmail(email: string): User | undefined {
        return this.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    }
}
