import Link from 'next/link';
import VisitUs from '../VisitUs';
import '../restaurant/tailwind.css';

export const metadata = { title: 'Visit Us | Bun & Patty' };

export default function LocationsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[1440px] bg-black text-white">
      <header className="mx-4 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#b1f000] py-6 sm:mx-8">
        <Link href="/" className="text-3xl font-black uppercase sm:text-4xl">Bun<span className="text-[#b1f000]">&amp;</span>Patty</Link>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-3 font-semibold sm:gap-6">
          <Link href="/">Home</Link>
          <Link href="/#menu">Menu</Link>
          <Link href="/locations" aria-current="page" className="rounded-full bg-[#b1f000] px-4 py-2 text-black">Locations</Link>
          <Link href="/#favorites">About</Link>
          <Link href="#visit">Contact</Link>
        </nav>
      </header>
      <VisitUs heading="h1" />
    </main>
  );
}
