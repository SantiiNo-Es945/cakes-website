import { z } from 'zod';

function todayInBogota() {
  return new Date().toLocaleDateString('en-CA', {
    timeZone: 'America/Bogota',
  });
}

export const orderSchema = z.object({
  nombre: z.string().trim().min(2, 'Escribe tu nombre'),
  telefono: z
    .string()
    .trim()
    .min(7, 'Escribe un teléfono válido')
    .regex(/^[0-9+\s()-]+$/, 'Solo números, espacias y +'),
  producto: z.string().min(1, 'Elige un producto'),
  porciones: z.coerce.number().min(5, 'Elige el tamaño'),
  fecha: z
    .string()
    .min(1, 'Elige una fecha')
    .refine(
      (value) => value >= todayInBogota(),
      'La fecha no puede ser en el pasado',
    ),
  mensaje: z.string().trim().max(500, 'Máximo 500 caracteres'),
});
