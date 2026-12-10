'use server';

import { orderSchema } from '@/lib/order-schema';
import { z } from 'zod';

export type OrderState = {
  errors?: Record<string, string[] | undefined>;
  success?: boolean;
};

export async function createOrder(
  _prevState: OrderState,
  formData: FormData,
): Promise<OrderState> {
  const data = Object.fromEntries(formData);
  const result = orderSchema.safeParse(data);

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  console.log('Pedido válido:', result.data);
  return { success: true };
}

