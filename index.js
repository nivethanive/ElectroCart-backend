import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/auth",authRoutes)

// MongoDB connect
mongoose.connect("mongodb://localhost:27017/foodie")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));


// Routes
app.get("/", (req, res) => {
  res.send("E-commerce Backend is Running 🚀");
});

// Server
app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
