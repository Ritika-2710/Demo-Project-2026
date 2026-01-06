"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const cors = require("cors");
const auth_route_1 = __importDefault(require("./routes/auth.route"));
const courses_route_1 = __importDefault(require("./routes/courses.route"));
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", auth_route_1.default);
app.use("/api/courses", courses_route_1.default);
module.exports = app;
