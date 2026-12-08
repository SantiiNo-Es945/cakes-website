import Image from 'next/image';
import { menuItems, formatPrice, priceTiers } from '@/lib/menu';

export default function MenuPage() {
  return (
    <section className="px-6 py-12 mx-auto max-w-6xl">
      <h1 className="font-serif text-3xl md:text-4xl text-center mb-8">Menú</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <article
            className="bg-white rounded-2xl overflow-hidden shadow-sm"
            key={item.id}
          >
            <Image
              className="w-full aspect-square object-cover"
              src={item.image}
              alt={item.name}
              width={400}
              height={400}
            />
            <div className="p-4">
              <h2 className="font-serif text-xl mb-2">{item.name}</h2>
              <p className="text-sm">{item.description}</p>
              {item.category === 'torta' && (
                <p className="mt-3 font-semibold text-berry">
                  Desde {formatPrice(priceTiers[0].price)}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
