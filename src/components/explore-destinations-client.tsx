"use client";

import { ArrowUpRight, CalendarDays, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type { Destination } from "@/lib/destinations";

export type { Destination };

const priceRanges = [
  { value: "all", label: "All Prices", min: 0, max: Infinity },
  { value: "under-1000", label: "Under $1000", min: 0, max: 1000 },
  { value: "1000-2000", label: "$1000 - $2000", min: 1000, max: 2000 },
  { value: "2000-3000", label: "$2000 - $3000", min: 2000, max: 3000 },
  { value: "3000-plus", label: "$3000+", min: 3000, max: Infinity },
];

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Highest Rated" },
];

const filterTriggerClass =
  "h-11 w-full rounded-none border-0 bg-transparent px-4 text-[11px] font-medium tracking-[0.12em] text-neutral-500 uppercase shadow-none focus-visible:ring-inset focus-visible:ring-1 focus-visible:ring-[#0098b8] data-placeholder:text-neutral-500 [&_svg]:text-neutral-400";

export default function ExploreDestinationsClient({
  destinations,
  error,
}: {
  destinations: Destination[];
  error: string | null;
}) {
  const [category, setCategory] = useState("All Categories");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");

  const categories = useMemo(
    () => [
      "All Categories",
      ...Array.from(
        new Set(destinations.map((d) => d.category).filter(Boolean)),
      ).sort(),
    ],
    [destinations],
  );

  const visible = useMemo(() => {
    const range =
      priceRanges.find((option) => option.value === priceRange) ??
      priceRanges[0];

    const filtered = destinations.filter(
      (destination) =>
        (category === "All Categories" || destination.category === category) &&
        destination.price >= range.min &&
        destination.price < range.max,
    );

    switch (sortBy) {
      case "price-asc":
        return [...filtered].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...filtered].sort((a, b) => b.price - a.price);
      case "rating-desc":
        return [...filtered].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
      default:
        return filtered;
    }
  }, [destinations, category, priceRange, sortBy]);

  const resetFilters = () => {
    setCategory("All Categories");
    setPriceRange("all");
    setSortBy("recommended");
  };

  return (
    <section id="destinations" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif text-4xl font-medium tracking-tight text-neutral-900">
          Explore All Destinations
        </h2>
        <p className="mt-3 text-sm text-neutral-500">
          Find your perfect travel experience from our curated collection
        </p>

        <div className="mt-10 grid divide-y divide-neutral-300 border border-neutral-300 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <Select
            value={category}
            onValueChange={(value) => value && setCategory(value)}
          >
            <SelectTrigger aria-label="Category" className={filterTriggerClass}>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent align="start">
              {categories.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={priceRange}
            onValueChange={(value) => value && setPriceRange(value)}
          >
            <SelectTrigger
              aria-label="Price range"
              className={filterTriggerClass}
            >
              <SelectValue placeholder="Price Range" />
            </SelectTrigger>
            <SelectContent align="start">
              {priceRanges.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={sortBy}
            onValueChange={(value) => value && setSortBy(value)}
          >
            <SelectTrigger aria-label="Sort by" className={filterTriggerClass}>
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent align="start">
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <p className="mt-5 text-[11px] text-neutral-500" aria-live="polite">
          Showing {visible.length} destination{visible.length === 1 ? "" : "s"}
        </p>

        {error ? (
          <div className="mt-5 border border-dashed border-red-300 px-6 py-16 text-center">
            <h3 className="font-serif text-2xl font-medium text-neutral-900">
              Couldn&apos;t load destinations
            </h3>
            <p className="mt-2 text-sm text-neutral-500">
              {error} Make sure the backend is running at{" "}
              <code>https://wanderlast-server-lemon.vercel.app/destination</code>.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 bg-[#0098b8] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0083a0]"
            >
              Retry
            </button>
          </div>
        ) : visible.length > 0 ? (
          <div className="mt-5 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((destination) => (
              <article key={destination.id} className="group">
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <Image
                    src={destination.imageUrl || "/destinations/image1.png"}
                    alt={destination.destinationName}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {destination.rating !== undefined && (
                    <p className="absolute top-3 right-3 flex items-center gap-0.5 bg-white/90 px-1.5 py-1 text-[10px] leading-none font-medium text-neutral-900">
                      {destination.rating.toFixed(1)}
                      <Star
                        aria-hidden="true"
                        className="size-3 fill-neutral-900 text-neutral-900"
                      />
                    </p>
                  )}
                </div>

                <div className="pt-3">
                  <p className="flex items-center gap-1 text-[10px] text-neutral-500">
                    <MapPin aria-hidden="true" className="size-3" />
                    {destination.country}
                  </p>

                  <div className="mt-1.5 flex items-start justify-between gap-3">
                    <h3 className="font-serif text-[17px] leading-tight font-medium text-neutral-900">
                      {destination.destinationName}
                    </h3>
                    <p className="shrink-0 text-sm font-semibold text-neutral-900">
                      ${destination.price}
                      <span className="text-[9px] font-normal text-neutral-400">
                        /Person
                      </span>
                    </p>
                  </div>

                  <p className="mt-1 flex items-center gap-1 text-[10px] text-neutral-500">
                    <CalendarDays aria-hidden="true" className="size-3" />
                    {destination.duration}
                  </p>

                  <div className="mt-3 border-t border-neutral-200 pt-2.5">
                    <div>
                      <Link
                        href={`/all-destination/${destination.id}`}
                        className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wide text-[#0098b8] uppercase transition-colors hover:text-[#0083a0] hover:underline hover:underline-offset-4"
                      >
                        Book Now
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5 border border-dashed border-neutral-300 px-6 py-16 text-center">
            <h3 className="font-serif text-2xl font-medium text-neutral-900">
              No destinations found
            </h3>
            <p className="mt-2 text-sm text-neutral-500">
              {destinations.length === 0
                ? "The backend returned no destinations yet. Add one from the Add Destination page."
                : "Try adjusting your category or price range filters."}
            </p>
            {destinations.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 bg-[#0098b8] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0083a0]"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
