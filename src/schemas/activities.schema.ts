import { z } from "zod";

export const leadActivitiesParamsSchema = z.object({
  params: z.object({
    leadId: z.string().uuid()
  })
});

export const createActivitySchema = z.object({
  params: z.object({
    leadId: z.string().uuid()
  }),
  body: z.object({
    type: z.string().min(2),
    content: z.string().min(2)
  })
});

export type CreateActivityInput = z.infer<typeof createActivitySchema>["body"];
