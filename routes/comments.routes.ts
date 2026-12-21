import { Router } from "express";
import * as controller from "../controllers/comments.controller.ts";
import { readId } from "../controllers/params.ts";
import { newComment, editComment } from "../middleware/validate.ts";

const router = Router();
router.get("/posts/:postId/comments", readId, controller.list);
router.post("/posts/:postId/comments", readId, newComment, controller.create);
router.patch("/comments/:id", readId, editComment, controller.update);
router.delete("/comments/:id", readId, controller.remove);
export default router;
