import { Suspense } from "react";
import ExploreDestinationsClient from "@/components/explore-destinations-client";
import { getDestinations } from "@/lib/destinations";

async function ExploreDestinationsSection() {
  const { destinations, error } = await getDestinations();
  return (
    <ExploreDestinationsClient destinations={destinations} error={error} />
  );
}

function ExploreDestinationsFallback() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl font-medium tracking-tight text-neutral-900">
          Explore All Destinations
        </h2>
        <p className="mt-3 text-sm text-neutral-500" aria-live="polite">
          Loading destinations…
        </p>
      </div>
    </section>
  );
}

export default function ExploreDestinations() {
  return (
    <Suspense fallback={<ExploreDestinationsFallback />}>
      <ExploreDestinationsSection />
    </Suspense>
  );
}
