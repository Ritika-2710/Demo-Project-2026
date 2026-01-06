const express = require("express");
const cors = require("cors");
import authRoutes from "./src/routes/auth.route";
import courseRoutes from "./src/routes/courses.route";
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);


module.exports = app;