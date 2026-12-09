import { Button } from '@/components/ui/button';
import LocationMap, { directionsUrl } from './LocationMap';
import './restaurant/tailwind.css';

export default function VisitUs({ heading: Heading = 'h2' }) {
  return (
    <section id="visit" className="mx-auto grid max-w-[1440px] gap-4 px-4 py-12 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-5" aria-labelledby="visit-title">
      <div className="flex flex-col justify-center rounded-3xl border border-neutral-700 bg-[#141414] p-6 text-white sm:p-9">
        <Heading id="visit-title" className="text-5xl leading-none font-black uppercase sm:text-7xl">Visit <span className="text-[#b1f000]">Us</span></Heading>
        <address className="mt-6 text-lg leading-relaxed font-semibold not-italic sm:text-2xl">293 Dalhousie Street, Unit 101<br />Byward Market, Ottawa</address>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="orange"><a href={directionsUrl}>Get Directions</a></Button>
          <Button asChild variant="accent"><a href="https://www.ubereats.com/">Order on Uber Eats</a></Button>
        </div>
      </div>
      <LocationMap className="block h-[360px] w-full rounded-3xl border-0 bg-neutral-100 sm:h-[480px]" />
    </section>
  );
}
