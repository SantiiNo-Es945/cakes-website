import OrderFrom from '@/components/OrderForm';

export default function PedidosPage() {
  return (
    <section className="px-6 py-12 mx-auto max-w-6xl">
      <h1 className="font-serif text-3xl md:text-4xl text-center mb-8">
        Haz tu pedido
      </h1>
      <OrderFrom />
    </section>
  );
}
