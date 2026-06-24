import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

import { AppError } from "../errors/AppError";

type TokenPayload = {
  sub: string;
  email?: string;
};

const getJwtSecret = (): string => {
  if (!process.env.JWT_SECRET) {
    throw new AppError("JWT secret is not configured", 500);
  }

  return process.env.JWT_SECRET;
};

export const generateToken = (payload: TokenPayload): string => {
  const options: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRES_IN ||
      "1d") as SignOptions["expiresIn"]
  };

  return jwt.sign(payload, getJwtSecret(), options);
};

export const verifyToken = (token: string): JwtPayload | string => {
  try {
    return jwt.verify(token, getJwtSecret());
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }
};
