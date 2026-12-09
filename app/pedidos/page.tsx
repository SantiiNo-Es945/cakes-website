import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { menuItems } from '@/lib/menu';
import { priceTiers } from '@/lib/menu';
import { formatPrice } from '@/lib/menu';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { createOrder } from './actions';

export default function PedidosPage() {
  return (
    <section className="px-6 py-12 mx-auto max-w-6xl">
      <h1 className="font-serif text-3xl md:text-4xl text-center mb-8">
        Haz tu pedido
      </h1>
      <form className="max-w-md mx-auto space-y-4" action ={createOrder}>
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre</Label>
          <Input id="nombre" name="nombre" type="text" autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="telefono">Teléfono/WhatsApp</Label>
          <Input id="telefono" name="telefono" type="tel" autoComplete="tel" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="producto">Producto</Label>
          <select
            name="producto"
            id="producto"
            className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-base md:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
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
          <select
            name="porciones"
            id="porciones"
            className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-base md:text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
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
          <Input id="fecha" name="fecha" type="date" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="mensaje">Mensaje</Label>
          <Textarea
            id="mensaje"
            name="mensaje"
            placeholder="Cuéntanos el sabor, el diseño o la ocasión…"
            rows={4}
          ></Textarea>
        </div>
        <Button
          type="submit"
          className="w-full bg-berry text-cream hover:bg-berry/80"
          
        >
          Enviar pedido (Próximamente)
        </Button>
      </form>
    </section>
  );
}
