import express from "express";
import dotenv from "dotenv";
import userRouter from "./routes/user.routes.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use("/users", userRouter);
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});
app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});