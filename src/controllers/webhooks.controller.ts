import { NextFunction, Request, Response } from "express";

import { webhooksService } from "../services/webhooks.service";

export const webhooksController = {
  receiveLead: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await webhooksService.receiveLead(req.body);

      return res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }
};
