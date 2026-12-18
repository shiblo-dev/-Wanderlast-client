import { ArrowLeft, CalendarDays, Check, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  BookNowButton,
  DeleteDestinationButton,
  EditDestinationButton,
} from "@/components/destination-detail-actions";
import { type Destination, getDestinationById } from "@/lib/destinations";

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}

function highlightsFor(destination: Destination): string[] {
  if (destination.highlights && destination.highlights.length > 0) {
    return destination.highlights;
  }

  // The backend has no highlights field yet, so derive the list from the
  // real destination data instead of inventing amenities.
  return [
    `Explore ${destination.destinationName} with a ${destination.category.toLowerCase()} travel experience`,
    destination.country ? `Guided trip across ${destination.country}` : null,
    destination.duration
      ? `${destination.duration} itinerary, fully planned for you`
      : null,
    destination.departureDate
      ? `Scheduled departure on ${formatDate(destination.departureDate)}`
      : null,
    `Best price guaranteed — $${destination.price} per person`,
  ].filter((item): item is string => Boolean(item));
}

const bookingPerks = [
  "Free cancellation up to 7 days",
  "Travel insurance included",
  "24/7 customer support",
];

function TopBar({ destination }: { destination?: Destination }) {
  return (
    <div className="flex items-center justify-between gap-3 py-4">
      <Link
        href="/all-destination"
        className="inline-flex items-center gap-1.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to Destinations
      </Link>
      <div className="flex items-center gap-2">
        {destination ? (
          <EditDestinationButton destination={destination} />
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex h-8 items-center gap-1.5 border border-neutral-300 bg-white px-3 text-xs font-medium text-neutral-700 disabled:opacity-50"
          >
            Edit
          </button>
        )}
        {destination ? (
          <DeleteDestinationButton destination={destination} />
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex h-8 items-center gap-1.5 border border-red-300 bg-white px-3 text-xs font-medium text-red-500 disabled:opacity-50"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

function DestinationDetails({ destination }: { destination: Destination }) {
  return (
    <>
      <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100 sm:aspect-[21/9]">
        <Image
          src={destination.imageUrl || "/destinations/image1.png"}
          alt={destination.destinationName}
          fill
          priority
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <p className="flex items-center gap-1 text-xs text-neutral-500">
            <MapPin aria-hidden="true" className="size-3.5" />
            {destination.country}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-neutral-900 sm:text-5xl">
            {destination.destinationName}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-600">
            {destination.rating !== undefined ? (
              <span className="flex items-center gap-1.5">
                <Star
                  aria-hidden="true"
                  className="size-4 fill-neutral-900 text-neutral-900"
                />
                <span className="font-medium text-neutral-900">
                  {destination.rating.toFixed(1)}
                </span>
                {destination.reviews !== undefined && (
                  <span className="text-neutral-400">
                    ({destination.reviews} reviews)
                  </span>
                )}
              </span>
            ) : (
              <span>{destination.category}</span>
            )}
            {destination.duration && (
              <span className="flex items-center gap-1.5">
                <CalendarDays aria-hidden="true" className="size-4" />
                {destination.duration}
              </span>
            )}
          </div>

          <h2 className="mt-9 font-serif text-2xl font-medium text-neutral-900">
            Overview
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600">
            {destination.description ||
              "No description has been added for this destination yet."}
          </p>

          <h2 className="mt-9 font-serif text-2xl font-medium text-neutral-900">
            Highlights
          </h2>
          <ul className="mt-4 grid gap-x-8 gap-y-3 text-sm text-neutral-600 sm:grid-cols-2">
            {highlightsFor(destination).map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <Check
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[#0098b8]"
                />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <aside>
          <p className="text-xs text-neutral-500">Starting from</p>
          <p className="mt-1 text-3xl font-semibold text-[#0098b8]">
            ${destination.price}
          </p>
          <p className="text-[11px] text-neutral-400">per person</p>

          <div className="mt-5 flex h-11 items-center justify-between bg-neutral-100 px-3 text-sm text-neutral-700">
            {destination.departureDate
              ? formatDate(destination.departureDate)
              : "Flexible dates"}
            <CalendarDays
              aria-hidden="true"
              className="size-4 text-neutral-400"
            />
          </div>

          <div className="mt-4">
            <BookNowButton destinationName={destination.destinationName} />
          </div>

          <ul className="mt-5 space-y-2.5 text-[13px] text-neutral-600">
            {bookingPerks.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <Check
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#0098b8]"
                />
                {perk}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}

async function DestinationDetailsSection({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { destination, error } = await getDestinationById(id);

  return (
    <section className="bg-white px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <TopBar destination={destination ?? undefined} />

        {error ? (
          <div className="border border-dashed border-red-300 px-6 py-16 text-center">
            <h1 className="font-serif text-2xl font-medium text-neutral-900">
              Couldn&apos;t load this destination
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              {error} Make sure the backend is running at{" "}
              <code>http://localhost:5000/destination</code>.
            </p>
          </div>
        ) : destination ? (
          <DestinationDetails destination={destination} />
        ) : (
          <div className="border border-dashed border-neutral-300 px-6 py-16 text-center">
            <h1 className="font-serif text-2xl font-medium text-neutral-900">
              Destination not found
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              This destination may have been removed.
            </p>
            <Link
              href="/all-destination"
              className="mt-6 inline-block bg-[#0098b8] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0083a0]"
            >
              Back to Destinations
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function DestinationDetailsFallback() {
  return (
    <section className="bg-white px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <TopBar />
        <p className="py-16 text-sm text-neutral-500" aria-live="polite">
          Loading destination…
        </p>
      </div>
    </section>
  );
}

export default function DestinationDetailsPage({
  params,
}: PageProps<"/all-destination/[id]">) {
  return (
    <Suspense fallback={<DestinationDetailsFallback />}>
      <DestinationDetailsSection params={params} />
    </Suspense>
  );
}
