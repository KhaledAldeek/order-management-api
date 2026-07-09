import {Product, User} from "./models";
import {Role} from "../enums/enums";

export type CreateProductDto = Omit<Product, "id">;
export type UpdateProductDto = Partial<CreateProductDto>;
export type ProductPreview = Pick<Product, "id" | "name" | "price">;
export type SafeUser = Omit<User, "password">;


export type RolePermissions = Record<Role, string[]>;
export const rolePermissions: RolePermissions = {
    [Role.Admin]: ["read", "write", "delete"],
    [Role.Customer]: ["read"]
};