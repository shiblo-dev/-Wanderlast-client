import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function StartJourney() {
  return (
    <section className="relative overflow-hidden text-center text-white">
      <Image
        src="/CTA.png"
        alt="Aerial view of an airplane flying over a lush tropical island surrounded by turquoise water"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/65"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/45"
      />

      <div className="relative px-4 py-20 sm:px-6 sm:py-24">
        <h2 className="font-serif text-4xl font-medium tracking-tight text-white drop-shadow-sm sm:text-5xl">
          Ready To Start Your Journey?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
          Join thousands of travelers who have discovered the world with us
        </p>
        <a
          href="#bookings"
          className="group mt-8 inline-flex items-center gap-3 bg-white px-7 py-3.5 text-xs font-semibold tracking-wider text-neutral-900 uppercase transition-colors hover:bg-neutral-100"
        >
          Book Your Trip Today
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
