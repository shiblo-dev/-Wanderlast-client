import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const searchFields = [
  {
    id: "location",
    label: "Location",
    placeholder: "Address, City Or Zip",
    name: "location",
  },
  {
    id: "date-duration",
    label: "Date/Duration",
    placeholder: "Anytime 3 Days",
    name: "date-duration",
  },
  { id: "budget", label: "Budget", placeholder: "$0-$3000", name: "budget" },
  { id: "people", label: "People", placeholder: "5-10", name: "people" },
];

export default function Banner() {
  return (
    <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col overflow-hidden bg-neutral-900 text-white">
      <Image
        src="/Banner.png"
        alt="Aerial view of a turquoise bay surrounded by a green, forested coastline"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/15" />

      <div className="relative flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="font-serif text-5xl leading-[1.08] font-medium text-white drop-shadow-sm sm:text-6xl lg:text-7xl">
          Discover Your
          <br />
          Next Adventure
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
          Explore breathtaking destinations and create unforgettable memories
          with our curated travel experiences.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#destinations"
            className="inline-flex items-center gap-2 bg-[#0098b8] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0083a0]"
          >
            Explore Now
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#destinations"
            className="inline-flex items-center bg-white/30 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm transition-colors hover:bg-white/40"
          >
            View Destination
          </a>
        </div>
      </div>

      <form className="relative grid grid-cols-2 bg-black/45 backdrop-blur-md lg:grid-cols-[repeat(4,1fr)_11rem]">
        {searchFields.map((field, index) => (
          <label
            key={field.id}
            htmlFor={field.id}
            className={cn(
              "block px-5 py-3.5",
              index % 2 === 1 && "border-l border-white/25",
              index >= 2 && "border-t border-white/25 lg:border-t-0",
              index > 0 && "lg:border-l lg:border-white/25",
            )}
          >
            <span className="block text-sm font-medium">{field.label}</span>
            <input
              id={field.id}
              name={field.name}
              placeholder={field.placeholder}
              className="mt-0.5 w-full bg-transparent text-xs text-white outline-none placeholder:text-white/70"
            />
          </label>
        ))}
        <button
          type="submit"
          className="col-span-2 flex items-center justify-center bg-[#0098b8] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#0083a0] lg:col-span-1 lg:py-0"
        >
          Search
        </button>
      </form>
    </section>
  );
}
