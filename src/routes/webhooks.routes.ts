import { Router } from "express";

import { webhooksController } from "../controllers/webhooks.controller";
import { apiKeyMiddleware } from "../middlewares/api-key.middleware";
import { validate } from "../middlewares/validate.middleware";
import { createLeadSchema } from "../schemas/leads.schema";

export const webhooksRouter = Router();

webhooksRouter.post(
  "/leads",
  apiKeyMiddleware,
  validate(createLeadSchema),
  webhooksController.receiveLead
);
