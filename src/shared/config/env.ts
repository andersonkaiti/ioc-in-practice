import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  QUEUE_URL: z.url(),
  ORDERS_TABLE: z.string(),
  REGION: z.string(),
})

export const env = envSchema.parse(process.env)
