import { z } from "zod";

export const env = z
 .object({
    MONGODB_URI : z.string(),
   MONGODB_DATABASE_NAME: z.string(),
 })

 .parse(process.env)