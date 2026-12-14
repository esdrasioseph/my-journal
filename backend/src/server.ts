import express, { type Express, type Request, type Response } from "express";
import { connectDB } from "./config/db.js";
import cors from "cors";
import publicRoutes from "./routes/public.ts";
import privateRoutes from "./routes/private.ts";
import auth from "./middlewares/auth.ts";

const app: Express = express();
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

connectDB();

app.use("/", publicRoutes);
app.use("/", auth, privateRoutes);

// app.post("/records", async (req: Request, res: Response) => {
//   const { content, date, emotion } = req.body;
//   const newRecord = await Record.create({ content, date, emotion });

//   res.status(201).json(newRecord);
// });

// app.get("/records", async (req: Request, res: Response) => {
//   res.status(200).json(await Record.find());
// });

// app.put("/records/:id", async (req: Request, res: Response) => {
//   const { content, date, emotion } = req.body;
//   await Record.findByIdAndUpdate(req.params.id, { content, date, emotion });

//   res.status(200).send("Atualização concluída");
// });

// app.delete("/records/:id", async (req: Request, res: Response) => {
//   const deletedRecord = await Record.deleteOne({ _id: req.params.id });
//   res.status(200).json(deletedRecord);
// });

app.listen(3000);
