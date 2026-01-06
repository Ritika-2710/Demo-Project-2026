import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:4000/api",
});

export const signup = (data: {
    name: string;
    email: string;
    password: string;
}) => api.post("/auth/signup", data);

export const login = (data: {
    email: string;
    password: string;
}) => api.post("/auth/login", data);

export const getCourses = () => api.get("/courses");
export const createCourse = (title: string) =>
    api.post("/courses", { title });