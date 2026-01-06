"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const courses_controller_1 = require("../controller/courses.controller");
const router = (0, express_1.Router)();
router.post("/", courses_controller_1.createCourse);
router.get("/", courses_controller_1.getCourses);
router.delete("/:id", courses_controller_1.deleteCourse);
exports.default = router;
