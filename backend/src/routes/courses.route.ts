import { Router } from "express";
import { createCourse, getCourses, deleteCourse } from "../controller/courses.controller";

const router = Router();

router.post("/", createCourse);
router.get("/", getCourses);
router.delete("/:id", deleteCourse);

export default router;