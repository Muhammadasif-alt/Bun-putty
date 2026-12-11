import { Button } from '@/components/ui/button';
import './restaurant/tailwind.css';

const googleListingUrl = 'https://www.google.com/maps?cid=11962944639581441280';
const sampleReviews = [
  ['Maya R.', 47, 'The edges on the smash burger were perfectly crispy. I’m coming back for the loaded fries.'],
  ['Jordan L.', 12, 'We stopped in after walking around ByWard Market. The classic double hit the spot, and the fries stayed crisp all the way home.'],
  ['Avery K.', 44, 'The spicy chicken sandwich had a good kick. The slaw balanced it out.'],
  ['Sam D.', 11, 'Quick lunch, generous portions, and really friendly service.'],
  ['Taylor M.', 25, 'We split the poutine and ordered burgers. The patties had a great sear, and the poutine was still hot when we opened it.'],
  ['Casey N.', 60, 'The veggie burger held together and had plenty of flavor. I’d order it again.'],
].map(([displayName, avatar, text]) => ({
  name: displayName,
  authorAttribution: { displayName, photoUri: `https://i.pravatar.cc/112?img=${avatar}` },
  rating: 5,
  text: { text },
}));

async function getGoogleReviews() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACES_PLACE_ID;
  if (!apiKey || !placeId) return null;

  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews,attributions',
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });

    if (response.ok) return await response.json();
    console.warn('Google Places reviews request returned status', response.status);
  } catch {
    console.warn('Google Places reviews request failed');
  }

  return null;
}

function ReviewCard({ review }) {
  const author = review.authorAttribution;
  const name = author?.displayName || 'Google reviewer';
  const photo = author?.photoUri;

  return (
    <article className="rounded-3xl border border-neutral-700 bg-neutral-900 px-6 py-7 shadow-lg shadow-black/40 sm:px-7">
      <div className="flex items-center gap-3 group-even:flex-row-reverse group-even:justify-between">
        {photo ? (
          <img src={photo} alt="" width="56" height="56" loading="lazy" referrerPolicy="no-referrer" className="size-14 shrink-0 rounded-full bg-neutral-800 object-cover ring-2 ring-[#b1f000]/70" />
        ) : (
          <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-lime-200 font-bold text-lime-950">{name[0].toUpperCase()}</span>
        )}
        <div className="min-w-0">
          {author?.uri ? (
            <a href={author.uri} target="_blank" rel="noopener noreferrer" className="font-bold break-words hover:underline">{name}</a>
          ) : (
            <p className="font-bold break-words">{name}</p>
          )}
          <p className="text-sm text-neutral-300">
            <span aria-hidden="true" className="mr-2 tracking-widest text-[#b1f000]">{'\u2605'.repeat(review.rating)}{'\u2606'.repeat(5 - review.rating)}</span>
            <span className="sr-only">{review.rating} out of 5 stars</span>
            {review.relativePublishTimeDescription}
          </p>
        </div>
      </div>
      {review.text?.text && <blockquote className="mx-0 mt-5 mb-0 leading-relaxed break-words text-neutral-100"><span aria-hidden="true" className="mr-1 font-bold text-[#b1f000]">“</span>{review.text.text}<span aria-hidden="true">”</span></blockquote>}
      {review.googleMapsUri && (
        <a href={review.googleMapsUri} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">View review on Google Maps</a>
      )}
    </article>
  );
}

export default async function Reviews({ gridClassName = 'mt-8 columns-1 gap-5 text-left sm:columns-2 lg:columns-3' } = {}) {
  const place = await getGoogleReviews();
  const showSamples = !process.env.GOOGLE_PLACES_API_KEY || !process.env.GOOGLE_PLACES_PLACE_ID;
  const reviews = showSamples ? sampleReviews : (place?.reviews ?? []);

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="text-white">
      <div className="mx-auto max-w-[1200px] text-center">
        <h2 id="reviews-title" className="font-black text-[#fff4e0]">Google <span className="text-[#b1f000]">Reviews</span></h2>
        {place?.rating != null && <p className="mt-3 font-semibold text-neutral-300">{place.rating.toFixed(1)} out of 5 · {place.userRatingCount} reviews</p>}
        {showSamples && <p className="mt-3 text-sm text-neutral-300">Design preview · Sample reviews and portraits</p>}
        {reviews.length === 0 && <p className="mt-4 text-neutral-300">See what guests are saying about Bun &amp; Patty on Google Maps.</p>}
        <div className={gridClassName}>
          {reviews.map((review) => (
            <div key={review.name} className="group mb-5 break-inside-avoid">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
        {place && reviews.length > 0 && <p className="mt-5 text-sm text-neutral-300">Google Maps · Reviews sorted by relevance</p>}
        {place?.attributions?.map(({ provider, providerUri }) => (
          <a key={provider} href={providerUri} className="mt-2 block text-sm underline">{provider}</a>
        ))}
        <div className="mt-7">
          <Button asChild variant="accent">
            <a href={googleListingUrl} target="_blank" rel="noopener noreferrer">Read all reviews on Google Maps</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
