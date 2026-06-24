import { NextFunction, Request, Response } from "express";
import { AnyZodObject, ZodEffects } from "zod";

type ValidationSchema = AnyZodObject | ZodEffects<AnyZodObject>;

export const validate =
  (schema: ValidationSchema) =>
  (req: Request, _res: Response, next: NextFunction) => {
    schema.parse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    next();
  };
