import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRouter from "./routes/authRoutes.js";
import noteRouter from "./routes/noteRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/notes", noteRouter);
export default app;