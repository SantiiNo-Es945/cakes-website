import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <section className="flex flex-col items-center text-center gap-4 px-6 py-20 md:py-28">
      <p className="uppercase tracking-widest text-xs text-berry">
        Tortas y postres · Bogotá
      </p>
      <h1 className="font-script text-5xl md:text-7xl text-berry">
        Hecho con amor
      </h1>

      <p className="text-base md:text-lg max-w-md">
        Tortas y postres artesanales, hechos a mano para tus ocasiones
        especiales.
      </p>

      <Link
        href="/menu"
        className="mt-4 px-6 py-2.5 bg-berry text-cream rounded-lg hover:brightness-90 transition"
      >
        Ver menú
      </Link>
      <Image
        src="/images/home-hero.jpg"
        alt="Torta de tres leches decorada con flores"
        width={800}
        height={1000}
        priority
        className='mt-10 w-full max-w-md rounded-2xl object-cover'
      />
    </section>
  );
}
