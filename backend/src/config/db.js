import mongoose from "mongoose";

export async function connectDB() {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Conectado ao MongoDB!");
    } catch (error) {
        console.error("Erro ao conectar no banco:", error);
        process.exit(1);
    }
}

