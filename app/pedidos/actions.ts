'use server';

import { orderSchema } from '@/lib/order-schema';

export async function createOrder(formData: FormData) {
  const data = Object.fromEntries(formData);
  const result = orderSchema.safeParse(data);

  if (!result.success) {
    console.log('Errores', result.error.issues);
    return;
  }

  console.log('Pedido válido:', result.data);
}
