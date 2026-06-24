import { Router } from "express";

import { activitiesController } from "../controllers/activities.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import {
  createActivitySchema,
  leadActivitiesParamsSchema
} from "../schemas/activities.schema";

export const activitiesRouter = Router({ mergeParams: true });

activitiesRouter.use(authMiddleware);

activitiesRouter.get(
  "/",
  validate(leadActivitiesParamsSchema),
  activitiesController.findByLead
);
activitiesRouter.post(
  "/",
  validate(createActivitySchema),
  activitiesController.create
);
