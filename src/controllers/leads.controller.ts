import { NextFunction, Request, Response } from "express";

import { leadsService } from "../services/leads.service";

export const leadsController = {
  findAll: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await leadsService.findAll(req.query);

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },

  findById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await leadsService.findById(req.params.id);

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await leadsService.create(req.body);

      return res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  },

  update: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await leadsService.update(req.params.id, req.body);

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },

  updateStatus: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await leadsService.updateStatus(req.params.id, req.body);

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  },

  remove: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await leadsService.remove(req.params.id);

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
};
