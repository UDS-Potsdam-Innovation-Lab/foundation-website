import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="text-7xl font-bold text-orange-600 sm:text-8xl" aria-hidden>404</p>
      <h1 className="mt-4 text-3xl font-bold text-[#001B3F] sm:text-4xl">
        Page not found / Seite nicht gefunden
      </h1>
      <p className="mt-4 max-w-xl text-lg text-[#0a0f4a]/90">
        The page you are looking for does not exist or has moved.
        <br />
        Die gesuchte Seite existiert nicht oder wurde verschoben.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/de" className="btn-outline">Startseite (DE)</Link>
      </div>
    </section>
  );
}
