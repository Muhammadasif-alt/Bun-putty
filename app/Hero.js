import Image from 'next/image';
import Link from 'next/link';
import Menu from './Menu';
import Favorites from './Favorites';
import About from './About';
import Reviews from './Reviews';
import VisitUs from './VisitUs';

const NAV = ['Home', 'Menu', 'Locations', 'About Us', 'Contact'];
const UBER_EATS_URL = 'https://www.ubereats.com/'; // apna Bun&Patty UberEats link lagao

export default function Hero() {
  return (
    <>
    <main className="homepage">
      <div className="hero">
      <div className="hero-picture" aria-hidden="true">
        <Image src="/images/bg-image.png" alt="" fill priority sizes="100vw" />
      </div>
      <header className="nav">
        <Link href="/" className="logo" aria-label="Bun&Patty home">
          <span className="logo-word">Bun<span>&amp;</span>Patty</span>
        </Link>
        <nav className="links" aria-label="Main">
          {NAV.map((n, i) => (
            <Link key={n} href={['/', '#menu', '#visit', '#about', '#visit'][i]} className={i === 0 ? 'on' : ''}>
              {n}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <a href={UBER_EATS_URL} target="_blank" rel="noopener noreferrer" className="btn green">Order Online <span aria-hidden>→</span></a>
        </div>
      </header>

      <section className="copy">
        <p className="kicker">FRESH <i /> TASTY <i /> LOCAL <b /></p>
        <h1>
          <span>The Ultimate</span>
          <span><em>Burger</em> Haven</span>
        </h1>
        <p className="lead">
          Welcome to our <strong>Burger Paradise</strong>, where every bite is a journey into flavor perfection!
          Indulge in a symphony of premium ingredients, expertly crafted patties, and mouthwatering sauces.
        </p>
        <div className="cta">
          <a href={UBER_EATS_URL} target="_blank" rel="noopener noreferrer" className="btn order-now">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 3l16 16M20 3L4 19M7 3v6M5 3v4a2 2 0 0 0 4 0V3"/></svg>
            Order Now <span aria-hidden>→</span>
          </a>
          <Link href="#menu" className="viewmenu">
            <span className="play"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg></span>
            View Menu
          </Link>
        </div>
      </section>
      </div>
      <Favorites />
      <Menu />
      <About />
      <Reviews />
      <VisitUs />
    </main>
    <footer className="home-footer text-sm text-neutral-300">
      <div className="mx-auto flex max-w-[1376px] flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <span>© 2026 Bun &amp; Patty</span>
        <a href="https://www.instagram.com/bunandpattycanada/#" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#b1f000] hover:underline">
          Instagram · @bunandpattycanada
        </a>
      </div>
    </footer>
    </>
  );
}
