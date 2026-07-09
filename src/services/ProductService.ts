import {InMemoryRepository} from "../repository/InMemoryRepository";
import {Product} from "../types/models";
import {CreateProductDto, ProductPreview, UpdateProductDto} from "../types/dtos";
import {ApiResult, fail, ok} from "../types/advanced";
import {isNonEmptyString, isValidPrice} from "../utils/typeGuards";

export class ProductService {
    private repo = new InMemoryRepository<Product>();

    create(dto: CreateProductDto): ApiResult<Product> {
        if (!isNonEmptyString(dto.name)) {
            return fail("Product name is required");
        }
        if (!isValidPrice(dto.price)) {
            return fail("Price must be a positive number");
        }
        const created = this.repo.create(dto as Product);
        return ok(created);
    }

    update(id: number, changes: UpdateProductDto): ApiResult<Product> {
        if (changes.price !== undefined && !isValidPrice(changes.price)) {
            return fail("Not Valid Price");
        }
        const updated = this.repo.update(id, changes);
        if (!updated) {
            return fail("The product was not found");
        }
        return ok(updated);
    }

    getById(id: number): ApiResult<Product> {
        const product = this.repo.getById(id);
        if (!product) {
            return fail("Not Found");
        }
        return ok(product);
    }

    getAllPreviews(): ProductPreview[] {
        return this.repo.getAll().map(product => {
            const {id, name, price} = product;
            return {id, name, price};
        });
    }

    delete(id: number): ApiResult<{ deleted: true }> {
        const deleted = this.repo.delete(id);
        if (!deleted) {
            return fail("Deletion Failed");
        }
        return ok({deleted: true});
    }
}