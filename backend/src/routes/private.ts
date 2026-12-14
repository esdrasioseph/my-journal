import { hash } from "argon2";
import express from "express";
import { type Request, type Response } from "express";
import mongoose from "mongoose";
import { User } from "./public.ts";

const router = express.Router();

const journalSchema = new mongoose.Schema({
  content: String,
  date: String,
  emotion: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

const Record = mongoose.model("Record", journalSchema);

router.get("/records", async (req: Request, res: Response) => {
  try {
    res.status(200).json(await Record.find({ user: req.userId }));
  } catch (error) {
    console.log("Something went wrong: ", error);
    return res.status(500).json({ message: "Error on find record" });
  }
});

router.post("/records", async (req: Request, res: Response) => {
  try {
    const { content, date, emotion } = req.body;

    const newRecord = await Record.create({
      content: content,
      date: date,
      emotion: emotion,
      user: req.userId,
    });

    res.status(201).json(newRecord);
  } catch (error) {
    console.log("Something went wrong: ", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/records/:id", async (req: Request, res: Response) => {
  try {
    const { content, date, emotion } = req.body;
    const updatedRecord = await Record.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { content, date, emotion },
    );

    if (!updatedRecord) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.status(200).json(updatedRecord);
  } catch (error) {
    console.log("Something went wrong: ", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/records/:id", async (req: Request, res: Response) => {
  try {
    const deletedRecord = await Record.deleteOne({
      _id: req.params.id,
      user: req.userId,
    });
    res.status(200).json(deletedRecord);
  } catch (error) {
    console.log("Something went wrong: ", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.patch("/profile", async (req: Request, res: Response) => {
  try {
    const { name, password } = req.body;

    if (!name && !password) {
      return res
        .status(400)
        .json({ message: "Please update the name or password" });
    }

    const updatedData: { name?: string; password?: string } = {};

    if (name && name.trim() !== "") {
      updatedData.name = name;
    }

    if (password && password.trim() !== "") {
      updatedData.password = await hash(password);
    }

    const updatedUser = await User.findByIdAndUpdate(req.userId, updatedData, {
      returnDocument: "after",
    }).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found!" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.log("Something went wrong: ", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Rota para acessar o nome de usuário
router.get("/profile", async (req: Request, res: Response) => {
  try {
    const user = await User.findById({ _id: req.userId });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const userName = user.name;
    res.status(200).json({ name: userName });
  } catch (error) {
    console.log("Something went wrong: ", error);
    return res.status(500).json({ message: "Error on find user" });
  }
});

export default router;
