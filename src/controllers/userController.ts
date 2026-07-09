import { Request, Response, Router } from "express";
import { UserService } from "../services/UserService";
import { isSuccess } from "../utils/typeGuards";
import { HttpStatus } from "../enums/enums";

const router = Router();
const userService = new UserService();

// POST / — register a new user
router.post("/", (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    const result = userService.register(name, email, password);

    if (isSuccess(result)) {
        res.status(HttpStatus.Created).json(result.data);
    } else {
        res.status(HttpStatus.BadRequest).json({ error: result.error });
    }
});

// GET /:id — get a user by id
router.get("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const result = userService.getById(id);

    if (isSuccess(result)) {
        res.status(HttpStatus.OK).json(result.data);
    } else {
        res.status(HttpStatus.NotFound).json({ error: result.error });
    }
});

export default router;