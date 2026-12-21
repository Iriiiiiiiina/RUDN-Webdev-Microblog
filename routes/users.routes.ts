import { Router } from "express";
import * as controller from "../controllers/users.controller.ts";
import { readId } from "../controllers/params.ts";
import { newUser, editUser } from "../middleware/validate.ts";

const router = Router();
router.get("/users", controller.list);
router.post("/users", newUser, controller.create);
router.get("/users/:id", readId, controller.get);
router.patch("/users/:id", readId, editUser, controller.update);
router.delete("/users/:id", readId, controller.remove);
export default router;
