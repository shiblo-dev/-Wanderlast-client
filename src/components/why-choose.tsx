import { Headset, Map as MapIcon, ShieldCheck } from "lucide-react";

const features = [
  {
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
    icon: ShieldCheck,
  },
  {
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
    icon: MapIcon,
  },
  {
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
    icon: Headset,
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-[#e9f7fa] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="font-serif text-4xl font-medium tracking-tight text-neutral-900">
            Why Choose Wanderlust
          </h2>
          <p className="mt-3 text-sm text-neutral-500">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="bg-white p-8">
              <feature.icon
                aria-hidden="true"
                className="size-8 text-[#0098b8]"
                strokeWidth={1.8}
              />
              <h3 className="mt-6 font-serif text-2xl font-medium text-neutral-900">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
