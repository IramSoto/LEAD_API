import { NextFunction, Request, Response } from "express";

import { AppError } from "../errors/AppError";

export const apiKeyMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const apiKey = req.header("x-api-key");

  if (!process.env.WEBHOOK_API_KEY) {
    throw new AppError("Webhook API key is not configured", 500);
  }

  if (!apiKey || apiKey !== process.env.WEBHOOK_API_KEY) {
    throw new AppError("Invalid API key", 401);
  }

  next();
};
