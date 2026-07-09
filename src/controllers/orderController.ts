import { Request, Response, Router } from "express";
import { OrderService } from "../services/OrderService";
import { isSuccess } from "../utils/typeGuards";
import { HttpStatus, OrderStatus } from "../enums/enums";

const router = Router();
const orderService = new OrderService();

// POST / — create an order
router.post("/", (req: Request, res: Response) => {
    const { userId, items } = req.body;
    const result = orderService.create(userId, items);

    if (isSuccess(result)) {
        res.status(HttpStatus.Created).json(result.data);
    } else {
        res.status(HttpStatus.BadRequest).json({ error: result.error });
    }
});

// PATCH /:id/status — transition an order's status
router.patch("/:id/status", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const newStatus: OrderStatus = req.body.newStatus;
    const result = orderService.transitionStatus(id, newStatus);

    if (isSuccess(result)) {
        res.status(HttpStatus.OK).json(result.data);
    } else {
        res.status(HttpStatus.BadRequest).json({ error: result.error });
    }
});

// GET /:id/status-description — human-readable status
router.get("/:id/status-description", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const result = orderService.getStatusDescription(id);

    if (isSuccess(result)) {
        res.status(HttpStatus.OK).json({ description: result.data });
    } else {
        res.status(HttpStatus.NotFound).json({ error: result.error });
    }
});

// GET /:id — get a single order
router.get("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const result = orderService.getById(id);

    if (isSuccess(result)) {
        res.status(HttpStatus.OK).json(result.data);
    } else {
        res.status(HttpStatus.NotFound).json({ error: result.error });
    }
});

export default router;