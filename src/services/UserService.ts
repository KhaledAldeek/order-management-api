import { InMemoryRepository } from "../repository/InMemoryRepository";
import { User } from "../types/models";
import { Role } from "../enums/enums";
import { SafeUser, rolePermissions } from "../types/dtos";
import { ApiResult, ok, fail } from "../types/advanced";

export class UserService {
    private repo = new InMemoryRepository<User>();

    private toSafeUser(user: User): SafeUser {
        const { password, ...safeUser } = user;
        return safeUser;
    }

    register(name: string, email: string, password: string): ApiResult<SafeUser> {
        const created = this.repo.create({
            id: 0,
            name,
            email,
            password,
            role: Role.Customer,
        });

        return ok(this.toSafeUser(created));
    }

    getById(id: number): ApiResult<SafeUser> {
        const user = this.repo.getById(id);
        if (!user) {
            return fail(`User ${id} not found`);
        }
        return ok(this.toSafeUser(user));
    }

    canDelete(role: Role): boolean {
        return rolePermissions[role].includes("delete");
    }
}