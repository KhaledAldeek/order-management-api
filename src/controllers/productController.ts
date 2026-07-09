import { Request, Response, Router } from "express";
import { ProductService } from "../services/ProductService";
import { isSuccess } from "../utils/typeGuards";
import { HttpStatus } from "../enums/enums";

const router = Router();
const productService = new ProductService();

// POST / — create a product
router.post("/", (req: Request, res: Response) => {
    const result = productService.create(req.body);

    if (isSuccess(result)) {
        res.status(HttpStatus.Created).json(result.data);
    } else {
        res.status(HttpStatus.BadRequest).json({ error: result.error });
    }
});

// GET /:id — get one product
router.get("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const result = productService.getById(id);

    if (isSuccess(result)) {
        res.status(HttpStatus.OK).json(result.data);
    } else {
        res.status(HttpStatus.NotFound).json({ error: result.error });
    }
});

// GET / — list all product previews
router.get("/", (_req: Request, res: Response) => {
    const previews = productService.getAllPreviews();
    res.status(HttpStatus.OK).json(previews);
});

// PATCH /:id — update a product
router.patch("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const result = productService.update(id, req.body);

    if (isSuccess(result)) {
        res.status(HttpStatus.OK).json(result.data);
    } else {
        res.status(HttpStatus.BadRequest).json({ error: result.error });
    }
});

// DELETE /:id — delete a product
router.delete("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const result = productService.delete(id);

    if (isSuccess(result)) {
        res.status(HttpStatus.OK).json(result.data);
    } else {
        res.status(HttpStatus.NotFound).json({ error: result.error });
    }
});

export default router;