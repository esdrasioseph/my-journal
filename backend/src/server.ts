import express, { type Express, type Request, type Response } from "express";
import { connectDB } from "./config/db.js";
import cors from "cors";
import publicRoutes from "./routes/public.ts";
import privateRoutes from "./routes/private.ts";
import auth from "./middlewares/auth.ts";

const app: Express = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
app.use(cors({ origin: CLIENT_ORIGIN }));
app.get("/health", (_req, res) => res.json({ status: "ok" })); // Confirmar se a API subiu

await connectDB(); // Espera a conexão com o banco para subir a API

app.use("/", publicRoutes);
app.use("/", auth, privateRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
