import { Router } from "express";

import studentRouters from "./students.router";
import courseRouters from "./course.routers";

const router = Router();

router.use("/students", studentRouters);

router.use("/course", courseRouters);

export default router;
