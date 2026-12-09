import { Button } from '@/components/ui/button';
import LocationMap, { directionsUrl } from './LocationMap';
import './restaurant/tailwind.css';

export default function VisitUs({ heading: Heading = 'h2' }) {
  return (
    <section id="visit" className="mx-auto grid max-w-[1440px] items-center gap-8 bg-black px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-[.75fr_1.25fr] lg:gap-12" aria-labelledby="visit-title">
      <div className="text-white lg:py-6">
        <Heading id="visit-title" className="text-5xl leading-none font-black uppercase sm:text-7xl">Visit <span className="text-[#b1f000]">Us</span></Heading>
        <address className="mt-5 text-lg leading-relaxed not-italic sm:text-2xl">293 Dalhousie Street, Unit 101<br /><span className="text-neutral-300">Byward Market, Ottawa</span></address>
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button asChild variant="orange"><a href={directionsUrl}>Get Directions</a></Button>
          <a href="https://www.ubereats.com/" className="py-2 font-semibold text-[#b1f000] underline decoration-[#b1f000]/50 underline-offset-4 hover:decoration-[#b1f000]">Order on Uber Eats <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <LocationMap className="block h-[320px] w-full rounded-2xl border-0 bg-neutral-100 sm:h-[420px]" />
    </section>
  );
}
