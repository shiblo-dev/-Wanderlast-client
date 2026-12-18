"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable.",
    name: "Michael Chen",
    location: "Singapore",
    image: "/person2.png",
    imageAlt: "Portrait of Michael Chen",
  },
  {
    quote:
      "Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!",
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/person1.png",
    imageAlt: "Portrait of Sarah Johnson",
  },
];

export default function TravelersSay() {
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const ordered = testimonials.map(
    (_, index) => testimonials[(startIndex + index) % testimonials.length],
  );

  const move = (delta: 1 | -1) => {
    setDirection(delta);
    setStartIndex(
      (current) =>
        (current + delta + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl font-medium tracking-tight text-neutral-900">
              What Travelers Say
            </h2>
            <p className="mt-3 text-sm text-neutral-500">
              Real experiences from our happy travelers
            </p>
          </div>

          <div className="flex shrink-0 gap-3 pt-1">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() => move(-1)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-colors hover:border-[#0098b8] hover:text-[#0098b8]"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => move(1)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-neutral-300 text-neutral-500 transition-colors hover:border-[#0098b8] hover:text-[#0098b8]"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div
          key={`${startIndex}-${direction}`}
          className={cn(
            "mt-10 grid gap-6 animate-in fade-in duration-300 lg:grid-cols-2",
            direction === 1 ? "slide-in-from-right-4" : "slide-in-from-left-4",
          )}
        >
          {ordered.map((testimonial) => (
            <article
              key={testimonial.name}
              className="flex border border-neutral-200 bg-white"
            >
              <div className="flex flex-1 flex-col p-6">
                <blockquote className="font-serif text-[15px] leading-relaxed text-neutral-900">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <footer className="mt-auto pt-6">
                  <p className="text-sm font-semibold text-[#0098b8]">
                    — {testimonial.name}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400">
                    {testimonial.location}
                  </p>
                </footer>
              </div>

              <div className="relative my-3 mr-3 ml-1 w-32 shrink-0 self-stretch sm:w-40">
                <Image
                  src={testimonial.image}
                  alt={testimonial.imageAlt}
                  fill
                  sizes="(min-width: 640px) 160px, 128px"
                  className="object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
