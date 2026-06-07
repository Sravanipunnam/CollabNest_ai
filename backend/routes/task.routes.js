import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { listByWorkspace, create, update, remove } from "../controllers/task.controller.js";

const router = Router();
router.use(protect);
router.get("/workspace/:workspaceId", listByWorkspace);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", remove);
export default router;
