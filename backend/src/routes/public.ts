import express from "express";
import { type Request, type Response } from "express";
import { hash, verify } from "argon2";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("A variável JWT_SECRET não está definida no .env");
}

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    unique: true,
    match: [/\S+@\S+\.\S+/, "Invalid email"],
  },
  password: { type: String, required: true },
});

export const User = mongoose.model("User", userSchema);

// Rota de Cadastro
router.post("/signup", async (req: Request, res: Response) => {
  try {
    const { email, name } = req.body;
    const password = req.body.password;

    if (!email?.trim() || !name?.trim() || !password?.trim()) {
      return res
        .status(400)
        .json({ message: "Please, fill in all the fields" });
    }

    const emailExist = await User.findOne({ email: email });

    if (emailExist) {
      return res.status(400).json({ message: "Email already registered!" });
    }

    const hashedPassword = await hash(password);

    const user = await User.create({
      name: name,
      email: email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, {
      expiresIn: "7 days",
    });

    res.status(201).json(token);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ message: "Invalid data" });
    }
    console.log("Something went wrong: ", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Rota de Login
router.post("/login", async (req: Request, res: Response) => {
  try {
    const userInfo = req.body;

    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(404).json({ message: "Invalid credentials" });
    }

    const isPassword = await verify(user.password, userInfo.password);

    if (!isPassword) {
      return res.status(404).json({ message: "Invalid credentials" });
    }

    // Após a verificação da existência do usuário e da senha, geramos o token JWT
    const token = jwt.sign({ id: user._id }, JWT_SECRET, {
      expiresIn: "7 days",
    });

    res.status(200).json(token);
  } catch (error) {
    console.log("An error occurred: ", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
