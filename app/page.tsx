import Link from 'next/link';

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
    </section>
  );
}
