import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  list, create, getOne, update, remove, addMember,
} from "../controllers/workspace.controller.js";

const router = Router();
router.use(protect);
router.get("/", list);
router.post("/", create);
router.get("/:id", getOne);
router.put("/:id", update);
router.delete("/:id", remove);
router.post("/:id/members", addMember);
export default router;
