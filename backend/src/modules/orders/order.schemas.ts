import { z } from 'zod';

export const createOrderBody = z.object({
  items: z
    .array(z.object({ productId: z.uuid(), quantity: z.number().int().min(1).max(99) }))
    .min(1)
    .max(50),
  couponCode: z.string().trim().toUpperCase().min(1).max(40).optional(),
});

export const orderIdParams = z.object({ id: z.uuid() });

export type CreateOrderInput = z.infer<typeof createOrderBody>;
