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
              {/* TODO: real postre price from client */}
              {item.category === 'postre' && (
                <p className="mt-8 font-semibold text-berry">$ 15.000</p>
              )}
            </div>
          </article>
        ))}
      </div>
      <h2 className="font-serif text-2xl md:text-3xl text-center mt-16 mb-16">
        Precios por porciones
      </h2>
      <ul className="max-w-md mx-auto bg-white rounded-2xl shadow-sm divide-y divide-blush">
        {priceTiers.map((tier) => (
          <li className="flex justify-between px-6 py-4" key={tier.portions}>
            <span>{tier.portions} porciones</span>
            <span className="font-semibold text-berry">
              {formatPrice(tier.price)}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-sm text-center mt-4">
        Los precios varían según sabor, diseño y cantidad de porciones.
      </p>
    </section>
  );
}
