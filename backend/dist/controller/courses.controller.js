"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCourse = exports.getCourses = exports.createCourse = void 0;
const supabase_1 = require("../supabase");
const createCourse = async (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.json({ message: "Title is required" });
    }
    const { data, error } = await supabase_1.supabase.from("courses").insert({ title });
    if (error) {
        return res.status(500).json({ message: error.message });
    }
    res.status(201).json(data);
};
exports.createCourse = createCourse;
const getCourses = async (_req, res) => {
    const { data, error } = await supabase_1.supabase
        .from("courses")
        .select("*");
    if (error) {
        return res.status(500).json({ message: error.message });
    }
    res.json(data);
};
exports.getCourses = getCourses;
const deleteCourse = async (req, res) => {
    const { id } = req.params;
    const { error } = await supabase_1.supabase
        .from("courses")
        .delete()
        .eq("id", id);
    if (error) {
        return res.status(500).json({ message: error.message });
    }
    res.json({ message: "Course deleted" });
};
exports.deleteCourse = deleteCourse;
