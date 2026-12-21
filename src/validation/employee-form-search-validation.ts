import z from "zod";

export const searchSchema = z.object({search : z.string().trim().min(3)})
export type TSearch = z.infer<typeof searchSchema>;