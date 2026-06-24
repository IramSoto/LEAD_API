import { prisma } from "../database/prisma";
import { AppError } from "../errors/AppError";
import { CreateActivityInput } from "../schemas/activities.schema";

export const activitiesService = {
  findByLead: async (leadId: string) => {
    const lead = await prisma.lead.findUnique({
      where: { id: leadId }
    });

    if (!lead) {
      throw new AppError("Lead not found", 404);
    }

    const activities = await prisma.activity.findMany({
      where: { leadId },
      orderBy: {
        createdAt: "desc"
      }
    });

    return {
      message: "Lead activities retrieved successfully",
      data: activities
    };
  },

  create: async (leadId: string, data: CreateActivityInput) => {
    const lead = await prisma.lead.findUnique({
      where: { id: leadId }
    });

    if (!lead) {
      throw new AppError("Lead not found", 404);
    }

    const activity = await prisma.activity.create({
      data: {
        leadId,
        type: data.type,
        content: data.content
      }
    });

    return {
      message: "Activity created successfully",
      data: activity
    };
  }
};
