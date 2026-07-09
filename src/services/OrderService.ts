import { InMemoryRepository } from "../repository/InMemoryRepository";
import { Order, OrderItem } from "../types/models";
import { OrderStatus } from "../enums/enums";
import { ApiResult, ok, fail } from "../types/advanced";
import { describeStatus } from "../utils/typeGuards";

const allowedTransitions: Record<OrderStatus, OrderStatus[]> = {
    [OrderStatus.Pending]: [OrderStatus.Shipped, OrderStatus.Cancelled],
    [OrderStatus.Shipped]: [OrderStatus.Delivered],
    [OrderStatus.Delivered]: [],
    [OrderStatus.Cancelled]: [],
};

export class OrderService {
    private repo = new InMemoryRepository<Order>();

    create(userId: number, items: OrderItem[]): ApiResult<Order> {
        if (items.length === 0) {
            return fail("Order must contain at least one item");
        }

        const order = this.repo.create({
            id: 0,
            userId,
            items,
            status: OrderStatus.Pending,
            createdAt: new Date(),
        });

        return ok(order);
    }

    transitionStatus(orderId: number, newStatus: OrderStatus): ApiResult<Order> {
        const order = this.repo.getById(orderId);
        if (!order) {
            return fail(`Order ${orderId} not found`);
        }

        const allowed = allowedTransitions[order.status];
        if (!allowed.includes(newStatus)) {
            return fail(`Cannot move order from ${order.status} to ${newStatus}`);
        }

        const updated = this.repo.update(orderId, { status: newStatus });
        return ok(updated!);
    }

    getStatusDescription(orderId: number): ApiResult<string> {
        const order = this.repo.getById(orderId);
        if (!order) {
            return fail(`Order ${orderId} not found`);
        }
        return ok(describeStatus(order.status));
    }

    getById(id: number): ApiResult<Order> {
        const order = this.repo.getById(id);
        if (!order) {
            return fail(`Order ${id} not found`);
        }
        return ok(order);
    }
}