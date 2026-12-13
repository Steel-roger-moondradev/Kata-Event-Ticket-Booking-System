import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { notFoundHandler } from "./utils/invalid_url";

dotenv.config();

export const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/health", (req, res) => {
  res.status(200).json({ message: "Server is healthy" });
});
app.use(notFoundHandler);
