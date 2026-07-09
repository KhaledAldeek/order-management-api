import {ApiResult} from "../types/advanced";
import {OrderStatus} from "../enums/enums";

// 1. Custom type guard using a type predicate
export function isSuccess<T>(result: ApiResult<T>): result is { success: true; data: T } {
    return result.success === true;
}

// 2. Type guard validating unknown input is a positive number
export function isValidPrice(value: unknown): value is number {
    return typeof value === "number" && value > 0;
}

// 3. Type guard validating unknown input is a non-empty string
export function isNonEmptyString(value: unknown): value is string {
    return typeof value === "string" && value.trim().length > 0;
}

// 4. Exhaustiveness check using `never`
export function describeStatus(status: OrderStatus): string {
    switch (status) {
        case OrderStatus.Pending:
            return "Order received, awaiting shipment";
        case OrderStatus.Shipped:
            return "Order is on its way";
        case OrderStatus.Delivered:
            return "Order has arrived";
        case OrderStatus.Cancelled:
            return "Order was canceled";
        default: {
            const exhaustiveCheck: never = status;
            throw new Error(`Unhandled status: ${exhaustiveCheck}`);
        }
    }
}