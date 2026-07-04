import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/dbconfig.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import AuthRouter from "./routes/auth.route.js";
import userRoutes from "./routes/user.route.js";

dotenv.config();

const app = express();


// middleware
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173", // frontend url
  credentials: true
}));

app.use(cookieParser());


// routes
app.use("/auth", AuthRouter);
app.use("/user", userRoutes);
app.get("/", (req, res) => {
  return res.json({
    message: "Server Started Successfully"
  });
});



// database connection
connectDB();


// server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});