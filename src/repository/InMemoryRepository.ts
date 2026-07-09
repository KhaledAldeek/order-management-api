import {HasId, Repository} from "./Repository";
import {it} from "node:test";

export class InMemoryRepository<T extends HasId> implements Repository<T> {
    private items: T[] = [];
    private nextId: number = 1;

    getAll(): T[] {
        return this.items;
    }

    getById(id: number): T | undefined {
        const item = this.items.find(i => i.id === id);
        if (!item) {
            return undefined;
        }
        return item;
    }

    create(item: T): T {
        const newItem = {...item, id: this.nextId};
        this.nextId++;
        this.items.push(newItem);
        return newItem;
    }

    update(id: number, changes: Partial<T>): T | undefined {
        const item = this.getById(id);
        if (!item) {
            return undefined;
        }
        Object.assign(item, changes);
        return item;
    }

    delete(id: number): boolean {
        const itemIndex = this.items.findIndex(i => i.id === id);
        if(itemIndex === -1){
            return false;
        }
        this.items.splice(itemIndex, 1);
        return true;
    }

}