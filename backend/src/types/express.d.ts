import "express";

declare global {
  namespace Express {
    interface Request {
      userId?: string; // Atualiza a interface Request para adicionar a chave userId
    }
  }
}
