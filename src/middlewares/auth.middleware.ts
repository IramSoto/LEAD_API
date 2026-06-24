import { NextFunction, Request, Response } from "express";
import { JwtPayload } from "jsonwebtoken";

import { AppError } from "../errors/AppError";
import { verifyToken } from "../helpers/jwt.helper";

export type AuthenticatedRequest = Request & {
  user?: JwtPayload | string;
};

export const authMiddleware = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    throw new AppError("Authorization header is required", 401);
  }

  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new AppError("Invalid authorization format", 401);
  }

  req.user = verifyToken(token);

  next();
};
