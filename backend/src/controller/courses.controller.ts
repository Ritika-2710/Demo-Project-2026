import { Request, Response } from "express";
import { supabase } from "../supabase";

export const createCourse = async (req: Request, res: Response) => {
    const { title } = req.body;

    if (!title) {
        return res.json({ message: "Title is required" });
    }
    const { data, error } = await supabase.from("courses").insert({ title });
    if (error) {
        return res.status(500).json({ message: error.message });
    }
    res.status(201).json(data);
}


export const getCourses = async (_req: Request, res: Response) => {
    const { data, error } = await supabase
        .from("courses")
        .select("*");

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    res.json(data);
};

export const deleteCourse = async (req: Request, res: Response) => {
    const { id } = req.params;

    const { error } = await supabase
        .from("courses")
        .delete()
        .eq("id", id);

    if (error) {
        return res.status(500).json({ message: error.message });
    }

    res.json({ message: "Course deleted" });
}