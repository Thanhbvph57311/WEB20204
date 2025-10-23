import { Router } from "express";
import {
  createCourse,
  deleteCourse,
  getAll,
  getById,
  updateCourse,
} from "../controllers/course.controller";

const router = Router();

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", createCourse);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);

export default router;
