"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.signup = void 0;
const supabase_1 = require("../supabase");
const signup = async (req, res) => {
    const { name, email, password } = req.body;
    console.log("🚀 ~ signup ~ email:", email);
    console.log("🚀 ~ signup ~ name:", name);
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password is required' });
    }
    const { data, error } = await supabase_1.supabase.auth.signUp({ options: { data: { name } }, email, password });
    if (error) {
        return res.status(400).json({ message: error.message });
    }
    res.status(201).json({
        message: "Signup is successfull",
        data: data.user,
        session: data.session
    });
};
exports.signup = signup;
const login = async (req, res) => {
    const { email, password } = req.body;
    const { data, error } = await supabase_1.supabase.auth.signInWithPassword({ email, password });
    if (error) {
        return res.status(401).json({ message: error });
    }
    return res.json({ message: "LoggedIn Successfully", data: data });
};
exports.login = login;
