'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { menuItems } from '@/lib/menu';
import { priceTiers } from '@/lib/menu';
import { formatPrice } from '@/lib/menu';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { createOrder } from '@/app/pedidos/actions';
import { useActionState } from 'react';

export default function OrderFrom() {
  const [state, formAction, isPending] = useActionState(createOrder, {});
  return (
    <form className="max-w-md mx-auto space-y-4" action={formAction}>
      <div className="space-y-2">
        <Label htmlFor="nombre">Nombre</Label>
        {state.errors?.nombre && (
          <p className="text-sm text-red-600">{state.errors.nombre[0]}</p>
        )}
        <Input
          id="nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          defaultValue={state.values?.nombre}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="telefono">Teléfono/WhatsApp</Label>
        {state.errors?.telefono && (
          <p className="text-sm text-red-600">{state.errors.telefono[0]}</p>
        )}
        <Input
          id="telefono"
          name="telefono"
          type="tel"
          autoComplete="tel"
          defaultValue={state.values?.telefono}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="producto">Producto</Label>
        {state.errors?.producto && (
          <p className="text-sm text-red-600">{state.errors.producto[0]}</p>
        )}
        <select
          key={state.values?.producto}
          name="producto"
          id="producto"
          className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-base md:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          defaultValue={state.values?.producto}
        >
          <option value="">Elige un producto</option>
          {menuItems.map((item) => (
            <option value={item.id} key={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="porciones">Porciones</Label>
        {state.errors?.porciones && (
          <p className="text-sm text-red-600">{state.errors.porciones[0]}</p>
        )}
        <select
          key={state.values?.porciones}
          name="porciones"
          id="porciones"
          className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-base md:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          defaultValue={state.values?.porciones}
        >
          <option value="">Elige el tamaño</option>
          {priceTiers.map((tier) => (
            <option value={tier.portions} key={tier.portions}>
              {tier.portions} porciones - {formatPrice(tier.price)}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="fecha">Fecha de entrega</Label>
        {state.errors?.fecha && (
          <p className="text-sm text-red-600">{state.errors.fecha[0]}</p>
        )}
        <Input
          id="fecha"
          name="fecha"
          type="date"
          defaultValue={state.values?.fecha}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="mensaje">Mensaje</Label>
        <Textarea
          id="mensaje"
          name="mensaje"
          placeholder="Cuéntanos el sabor, el diseño o la ocasión…"
          rows={4}
          defaultValue={state.values?.mensaje}
        ></Textarea>
      </div>
      {state.success === true && (
        <div>
          <p className="rounded-lg bg-blush p-4 text-center">
            ¡Gracias! Recibimos tu pedido y te contactaremos pronto por WhatsApp
            y confirmarlo.
            <a
              href={state.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded-lg bg-berry text-cream hover:bg-berry/80 px-6 py-2.5"
            >
              Confirmar por WhatsApp
            </a>
          </p>
        </div>
      )}
      {state.errors?.form && (
        <p className="text-sm text-red-600">{state.errors.form[0]}</p>
      )}
      <Button
        type="submit"
        className="w-full bg-berry text-cream hover:bg-berry/80"
        disabled={isPending}
      >
        {isPending ? 'Enviando...' : 'Enviar pedido (Próximamente)'}
      </Button>
    </form>
  );
}
