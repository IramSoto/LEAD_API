import { leadsService } from "./leads.service";
import { CreateLeadInput } from "../schemas/leads.schema";

export const webhooksService = {
  receiveLead: async (data: CreateLeadInput) => {
    const result = await leadsService.create(data);

    return {
      message: "Webhook lead received successfully",
      data: result.data
    };
  }
};
