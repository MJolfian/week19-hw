import z from "zod";

export const searchSchema = z.object({search : z.string().trim().refine(value => value.length === 0 || value.length >= 3,{message : "Enter at least 3 characters"})})
export type TSearch = z.infer<typeof searchSchema>;