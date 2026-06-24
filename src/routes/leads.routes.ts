import { Router } from "express";

import { leadsController } from "../controllers/leads.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import {
  changeLeadStatusSchema,
  createLeadSchema,
  leadIdSchema,
  listLeadsSchema,
  updateLeadSchema
} from "../schemas/leads.schema";

export const leadsRouter = Router();

leadsRouter.use(authMiddleware);

leadsRouter.get("/", validate(listLeadsSchema), leadsController.findAll);
leadsRouter.post("/", validate(createLeadSchema), leadsController.create);
leadsRouter.get("/:id", validate(leadIdSchema), leadsController.findById);
leadsRouter.put("/:id", validate(updateLeadSchema), leadsController.update);
leadsRouter.patch(
  "/:id/status",
  validate(changeLeadStatusSchema),
  leadsController.updateStatus
);
leadsRouter.delete("/:id", validate(leadIdSchema), leadsController.remove);
