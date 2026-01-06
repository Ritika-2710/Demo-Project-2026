import { Request, Response } from "express";
import { supabase } from "../supabase";


export const signup = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    console.log("🚀 ~ signup ~ email:", email)
    console.log("🚀 ~ signup ~ name:", name)

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password is required' })
    }

    const { data, error } = await supabase.auth.signUp({ options: { data: { name } }, email, password });

    if (error) {
        return res.status(400).json({ message: error.message })
    }
    res.status(201).json({
        message: "Signup is successfull",
        data: data.user,
        session: data.session
    })
}

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
        return res.status(401).json({ message: error });
    }
    return res.json({ message: "LoggedIn Successfully", data: data })
}