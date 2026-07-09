export interface HasId {
    id: number;
}

export interface Repository<T extends HasId> {
    getAll(): T[];
    getById(id: number): T | undefined;
    create(item: T): T;
    update(id: number, changes: Partial<T>): T | undefined;
    delete(id: number): boolean;
}

