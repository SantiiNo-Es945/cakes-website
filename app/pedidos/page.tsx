import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function PedidosPage() {
  return (
    <section className="px-6 py-12 mx-auto max-w-6xl">
      <h1 className="font-serif text-3xl md:text-4xl text-center mb-8">
        Haz tu pedido
      </h1>
      <form className="max-w-md mx-auto space-y-4">
        <div className="space-y-2">
          <Label htmlFor="nombre">Nombre</Label>
          <Input id="nombre" name="nombre" type="text" autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="telefono">Teléfono/WhatsApp</Label>
          <Input id="telefono" name="telefono" type="tel" autoComplete="tel" />
        </div>
      </form>
    </section>
  );
}
