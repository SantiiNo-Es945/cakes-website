import { menuItems } from '@/lib/menu';
import Image from 'next/image';

export default function MenuPage() {
  return (
    <section>
      <h1>Menú</h1>
      {menuItems.map((item) => (
        <article key={item.id}>
          <Image src={item.image} alt={item.name} width={400} height={400} />
          <h2>{item.name}</h2>
          <p>{item.description}</p>
        </article>
      ))}
    </section>
  );
}
