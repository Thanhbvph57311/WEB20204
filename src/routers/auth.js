import express from "express";
import {
  register,
  login,
  getAllUsers,
} from "../controllers/auth.controller.js";
import { validate } from "../middleware/auth.validate.js";
import { registerSchema, loginSchema } from "../middleware/auth.Schema.js";
import { authorize } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

router.get("/users", authorize(["admin"]), getAllUsers);

router.get("/profile", authorize(), (req, res) => {
  res.status(200).json({
    message: "Thông tin người dùng đã đăng nhập",
    user: req.user,
  });
});

export default router;
