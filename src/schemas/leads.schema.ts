import { z } from "zod";

export const leadStatusSchema = z.enum([
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "LOST",
  "WON"
]);

export const createLeadSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().optional(),
    company: z.string().optional(),
    source: z.string().min(2),
    status: leadStatusSchema.optional()
  })
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>["body"];

export const updateLeadSchema = z.object({
  params: z.object({
    id: z.string().uuid()
  }),
  body: z
    .object({
      name: z.string().min(2).optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      company: z.string().optional(),
      source: z.string().min(2).optional(),
      status: leadStatusSchema.optional()
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field is required"
    })
});

export type UpdateLeadInput = z.infer<typeof updateLeadSchema>["body"];

export const leadIdSchema = z.object({
  params: z.object({
    id: z.string().uuid()
  })
});

export const changeLeadStatusSchema = z.object({
  params: z.object({
    id: z.string().uuid()
  }),
  body: z.object({
    status: leadStatusSchema
  })
});

export type ChangeLeadStatusInput = z.infer<
  typeof changeLeadStatusSchema
>["body"];

export const listLeadsSchema = z.object({
  query: z.object({
    email: z.string().email().optional(),
    status: leadStatusSchema.optional(),
    source: z.string().optional(),
    from: z.string().datetime().optional(),
    to: z.string().datetime().optional()
  })
});

export type ListLeadsQuery = z.infer<typeof listLeadsSchema>["query"];
