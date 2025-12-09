import express from "express";
import dotenv from "dotenv";
import connectToMongo from "./database/mongoConnect.js";
import cookieParser from "cookie-parser";

import authRoutes from "./api/auth/routes/auth.js";
import pathfinderRoutes from "./api/pathfinder/routes/pathfinder.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/pathfinder", pathfinderRoutes);

app.listen(PORT, async () => {
  await connectToMongo();
  console.log(`Server is running on port ${PORT}`);
});
