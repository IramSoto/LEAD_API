import { NextFunction, Request, Response } from "express";

import { activitiesService } from "../services/activities.service";

export const activitiesController = {
  findByLead: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await activitiesService.findByLead(req.params.leadId);

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await activitiesService.create(req.params.leadId, req.body);

      return res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }
};
