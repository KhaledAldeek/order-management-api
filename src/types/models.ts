import {OrderStatus, Role} from "../enums/enums";

export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    description: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    role: Role;
}

export interface OrderItem {
    productId: number;
    quantity: number;
}

export interface Order {
    id: number;
    userId: number;
    items: OrderItem[];
    status: OrderStatus;
    createdAt: Date;
}




