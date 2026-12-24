'use server';

import { orderSchema } from '@/lib/order-schema';
import { z } from 'zod';
import { sql } from '@/lib/db';
import { WHATSAPP_NUMBER } from '@/lib/contact';
import { menuItems } from '@/lib/menu';
import { sendOrderEmail } from '@/lib/email';

export type OrderState = {
  errors?: Record<string, string[] | undefined>;
  success?: boolean;
  values?: Record<string, string>;
  whatsappUrl?: string;
};

export async function createOrder(
  _prevState: OrderState,
  formData: FormData,
): Promise<OrderState> {
  const data = Object.fromEntries(formData);
  const result = orderSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: z.flattenError(result.error).fieldErrors,
      values: data as Record<string, string>,
    };
  }

  const { nombre, telefono, producto, porciones, fecha, mensaje } = result.data;

  try {
    await sql` INSERT INTO orders (nombre, telefono, producto, porciones, fecha, mensaje)
  VALUES (${nombre}, ${telefono}, ${producto}, ${porciones}, ${fecha}, ${mensaje})`;
  } catch (error) {
    console.error('Error saving order:', error);
    return {
      errors: {
        form: [
          'No pudimos guardar tu pedido. Intenta de nuevo o escríbenos por WhatsApp.',
        ],
      },
      values: data as Record<string, string>,
    };
  }

  const productName =
    menuItems.find((item) => item.id === producto)?.name ?? producto;

  const message =
    `¡Hola Kusy Kay! Quiero hacer un pedido:\n` +
    `Nombre: ${nombre}\n` +
    `Producto: ${productName}\n` +
    `Porciones: ${porciones}\n` +
    `Fecha: ${fecha}\n` +
    `Mensaje: ${mensaje}`;

  await sendOrderEmail(
    `Nuevo pedido: ${productName} para ${fecha}`,
    `${message}\nTeléfono: ${telefono}`,
  );

  return {
    success: true,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
  };
}
