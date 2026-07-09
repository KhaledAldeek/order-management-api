# Order Management API

A small backend project built with **Node.js, Express, and TypeScript**, designed to demonstrate a solid, practical understanding of TypeScript's core type-system features: **Generics, Utility Types, Enums, Advanced Types, Type Narrowing, and Strict Mode.**

This isn't a production-ready e-commerce system — it uses in-memory storage instead of a real database, since the goal was mastering the type system, not persistence. The domain (Users, Products, Orders) is intentionally simple so the TypeScript patterns stay front and center.

---

## Tech Stack

- **Node.js** + **Express** — HTTP server and routing
- **TypeScript** (strict mode) — full static type safety across the codebase
- **In-memory data store** — no database, data resets on server restart

---

## Getting Started

```bash
# Install dependencies
npm install

# Run in development mode (auto-restarts on file changes)
npm run dev

# Type-check the whole project without emitting files
npx tsc --noEmit

# Compile to JavaScript (output in /dist)
npm run build
```

Server runs by default at `http://localhost:3000`.

---

## Project Structure

```
src/
├── enums/
│   └── enums.ts              # OrderStatus, Role, HttpStatus
├── types/
│   ├── models.ts              # Core domain interfaces: User, Product, Order, OrderItem
│   ├── advanced.ts            # ApiResult<T> discriminated union, mapped/conditional/template literal types
│   └── dtos.ts                # DTOs built from utility types (Partial, Omit, Pick, Record)
├── repository/
│   ├── Repository.ts          # Generic Repository<T> interface + HasId constraint
│   └── InMemoryRepository.ts  # Generic in-memory CRUD implementation, reused across all entities
├── services/
│   ├── ProductService.ts
│   ├── OrderService.ts
│   └── UserService.ts
├── utils/
│   └── typeGuards.ts          # Custom type guards + exhaustiveness checking
├── controllers/
│   ├── productController.ts
│   ├── orderController.ts
│   └── userController.ts
└── server.ts                  # Express app entry point, route wiring
```

---

## API Endpoints

### Users
| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Register a new user |
| GET | `/users/:id` | Get a user by id (password never included in response) |

### Products
| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | List all products (lightweight preview: id, name, price) |
| GET | `/products/:id` | Get a single product by id |
| PATCH | `/products/:id` | Update a product (partial updates supported) |
| DELETE | `/products/:id` | Delete a product |

### Orders
| Method | Endpoint | Description |
|---|---|---|
| POST | `/orders` | Create an order (starts in `PENDING` status) |
| GET | `/orders/:id` | Get a single order by id |
| PATCH | `/orders/:id/status` | Transition an order's status (validated against legal transitions) |
| GET | `/orders/:id/status-description` | Get a human-readable status description |

### Order Status Lifecycle

```
PENDING → SHIPPED → DELIVERED
PENDING → CANCELLED
```

Any other transition (e.g. `DELIVERED → PENDING`) is rejected by the service layer.

---

## Where Each TypeScript Concept Lives

| Concept | File(s) | What to look at |
|---|---|---|
| **Generics** | `repository/Repository.ts`, `repository/InMemoryRepository.ts` | A single `Repository<T extends HasId>` interface and `InMemoryRepository<T>` class reused across `Product`, `User`, and `Order` with zero duplicated CRUD logic |
| **Utility Types** | `types/dtos.ts` | `Omit<Product, "id">`, `Partial<CreateProductDto>`, `Pick<Product, "id" \| "name" \| "price">`, `Omit<User, "password">`, `Record<Role, string[]>` |
| **Enums** | `enums/enums.ts` | `OrderStatus` and `Role` (string enums), `HttpStatus` (numeric enum) |
| **Advanced Types** | `types/advanced.ts` | `ApiResult<T>` discriminated union (`ApiSuccess<T> \| ApiFailure`), used as the return type of every service method that can fail |
| **Type Narrowing** | `utils/typeGuards.ts` | Custom type guard `isSuccess()` (type predicate), `unknown`-narrowing validators (`isValidPrice`, `isNonEmptyString`), and an exhaustiveness check using `never` in `describeStatus()` |
| **Strict Mode** | `tsconfig.json` | `"strict": true` plus extra checks (`noUnusedLocals`, `noImplicitReturns`, `noFallthroughCasesInSwitch`) — project compiles with zero implicit `any` anywhere |

---

## Example Request Flow

```bash
# 1. Register a user
POST /users
{ "name": "Khaled", "email": "khaled@example.com", "password": "1234" }

# 2. Create a product
POST /products
{ "name": "Laptop", "price": 1200, "stock": 5, "description": "A laptop" }

# 3. Create an order
POST /orders
{ "userId": 1, "items": [{ "productId": 1, "quantity": 2 }] }

# 4. Ship the order
PATCH /orders/1/status
{ "newStatus": "SHIPPED" }

# 5. Check the status description
GET /orders/1/status-description
```

---

## Known Limitations (intentional, given the project's scope)

- No real database — data is lost on restart.
- No authentication/authorization middleware yet — `UserService.canDelete(role)` exists but isn't wired into the delete routes.
- Request body validation is minimal — types like `OrderStatus` are asserted, not runtime-validated (a library like `zod` would close this gap in a production app).

---

## Possible Next Steps

- Wire `UserService.canDelete()` into `productController`'s `DELETE /:id` route for real authorization
- Add runtime request validation (e.g. `zod`) on top of the existing compile-time types
- Add a generic `PaginatedResult<T>` wrapper for list endpoints
- Swap `InMemoryRepository<T>` for a real database-backed implementation — the `Repository<T>` interface should barely need to change, which is the whole point of coding to an interface
