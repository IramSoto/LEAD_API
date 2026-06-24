import { Prisma } from "@prisma/client";

import { prisma } from "../database/prisma";
import { AppError } from "../errors/AppError";
import {
  ChangeLeadStatusInput,
  CreateLeadInput,
  ListLeadsQuery,
  UpdateLeadInput
} from "../schemas/leads.schema";

export const leadsService = {
  findAll: async (query: ListLeadsQuery) => {
    const where: Prisma.LeadWhereInput = {};

    if (query.email) {
      where.email = {
        contains: query.email,
        mode: "insensitive"
      };
    }

    if (query.status) {
      where.status = query.status;
    }

    if (query.source) {
      where.source = {
        contains: query.source,
        mode: "insensitive"
      };
    }

    if (query.from || query.to) {
      where.createdAt = {
        ...(query.from ? { gte: new Date(query.from) } : {}),
        ...(query.to ? { lte: new Date(query.to) } : {})
      };
    }

    const leads = await prisma.lead.findMany({
      where,
      orderBy: {
        createdAt: "desc"
      }
    });

    return {
      message: "Leads retrieved successfully",
      data: leads
    };
  },

  findById: async (id: string) => {
    const lead = await prisma.lead.findUnique({
      where: { id },
      include: {
        activities: {
          orderBy: {
            createdAt: "desc"
          }
        }
      }
    });

    if (!lead) {
      throw new AppError("Lead not found", 404);
    }

    return {
      message: "Lead retrieved successfully",
      data: lead
    };
  },

  create: async (data: CreateLeadInput) => {
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase().trim(),
        phone: data.phone,
        company: data.company,
        source: data.source,
        status: data.status
      }
    });

    return {
      message: "Lead created successfully",
      data: lead
    };
  },

  update: async (id: string, data: UpdateLeadInput) => {
    await leadsService.findById(id);

    const lead = await prisma.lead.update({
      where: { id },
      data: {
        ...data,
        email: data.email ? data.email.toLowerCase().trim() : undefined
      }
    });

    return {
      message: "Lead updated successfully",
      data: lead
    };
  },

  updateStatus: async (id: string, data: ChangeLeadStatusInput) => {
    await leadsService.findById(id);

    const lead = await prisma.lead.update({
      where: { id },
      data: {
        status: data.status
      }
    });

    return {
      message: "Lead status updated successfully",
      data: lead
    };
  },

  remove: async (id: string) => {
    await leadsService.findById(id);

    await prisma.lead.delete({
      where: { id }
    });

    return {
      message: "Lead deleted successfully"
    };
  }
};
