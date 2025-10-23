import { Router } from "express";
import {
  createStudent,
  deleteStudent,
  getAll,
  getById,
  updateStudent,
} from "../controllers/students.controller";

const router = Router();

router.get("/", getAll);
router.get("/:id", getById);
router.post("/", createStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;
