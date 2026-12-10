import HeroCarousel from './HeroCarousel';
import Link from 'next/link';
import Menu from './Menu';
import Favorites from './Favorites';
import About from './About';
import Reviews from './Reviews';
import VisitUs from './VisitUs';
import SiteFooter from './SiteFooter';

const NAV = ['Home', 'Menu', 'Locations', 'About Us', 'Contact'];
const UBER_EATS_URL = 'https://www.ubereats.com/'; // apna Bun&Patty UberEats link lagao

export default function Hero() {
  return (
    <>
    <main className="homepage">
      <HeroCarousel orderUrl={UBER_EATS_URL}>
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

      </HeroCarousel>
      <Favorites />
      <Menu />
      <About />
      <Reviews />
      <VisitUs />
    </main>
    <SiteFooter />
    </>
  );
}
