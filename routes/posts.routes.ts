import { Router } from "express";
import * as controller from "../controllers/posts.controller.ts";
import { readId } from "../controllers/params.ts";
import { newPost, editPost } from "../middleware/validate.ts";

const router = Router();
router.get("/posts", controller.list);
router.post("/posts", newPost, controller.create);
router.get("/posts/:id", readId, controller.get);
router.patch("/posts/:id", readId, editPost, controller.update);
router.delete("/posts/:id", readId, controller.remove);
export default router;
