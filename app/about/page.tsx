import Image from "next/image";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { awards } from "@/lib/data";

export const metadata = {
  title: "About Us | Oversea Seafood KL",
  description:
    "Learn about Oversea Seafood KL — part of Oversea Enterprise Berhad, one of Malaysia's most celebrated restaurant groups — and our unique tank-to-table live seafood dining concept.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 bg-[#FAF6EC]">
      {/* Hero band */}
      <div className="wave-bg py-20 px-4 text-center relative overflow-hidden">
        <FadeReveal>
          <SectionHeading
            eyebrow="Our Story"
            title="Where Aquarium Meets Kitchen"
            subtitle="We're not just a seafood restaurant. We're an experience — part of one of Malaysia's most decorated culinary groups."
            light
          />
        </FadeReveal>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* The group */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <FadeReveal direction="left">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#0E7090] mb-3">
                The Oversea Enterprise Berhad Group
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#221E1A] mb-6 leading-tight"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                A Legacy of Malaysian Culinary Excellence
              </h2>
              <div className="prose prose-base text-[#221E1A]/70 space-y-4">
                <p>
                  Oversea Seafood KL is proudly part of <strong className="text-[#221E1A]">Oversea Enterprise Berhad</strong> — a publicly-listed Malaysian restaurant group with decades of history and a collection of brands including Restaurant Oversea, Oversea Palace Seafood, and EMP KL.
                </p>
                <p>
                  Over the years, the group has earned recognition from some of the most prestigious culinary bodies in Asia: <strong className="text-[#221E1A]">"Asia's Finest Restaurants,"</strong> <strong className="text-[#221E1A]">"Greatest Table in Kuala Lumpur,"</strong> a gold medal at the <strong className="text-[#221E1A]">World Gold Kitchen Cooking Grand Competition</strong>, and certification from the <strong className="text-[#221E1A]">World Chinese Cuisine Association</strong>.
                </p>
                <p>
                  That's the kitchen this outlet is born from. The accolades are real, the chefs are serious — but we've built this particular experience to feel like a celebration, not a ceremony.
                </p>
              </div>
            </div>
          </FadeReveal>

          <FadeReveal direction="right">
            <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden bg-[#c8e8f0]">
              <Image
                src="/images/hero/hero-bg.jpg"
                alt="The dining room at Oversea Seafood KL"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeReveal>
        </div>

        {/* This outlet */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <FadeReveal direction="left" className="order-2 lg:order-1">
            <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden bg-[#c8e8f0]">
              <Image
                src="/images/gallery/tanks-1.jpg"
                alt="Live seafood tanks on the first floor"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeReveal>

          <FadeReveal direction="right" className="order-1 lg:order-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#D9572C] mb-3">
                This Outlet · Pork-Free
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#221E1A] mb-6 leading-tight"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Our Tanks. Your Dinner. Literally.
              </h2>
              <div className="space-y-4 text-[#221E1A]/70 text-base">
                <p>
                  At 436 Jalan Tun Razak — right beside Royal Selangor Golf Club and near Spark Club KL — we've built something you don't find anywhere else in KL: a first-floor aquarium gallery where your dinner is literally swimming when you arrive.
                </p>
                <p>
                  We stock <strong className="text-[#221E1A]">30+ types of live seafood</strong> — Australian lobsters, Indonesian mud crabs, Canadian oysters, tiger prawns, clams, mantis prawns and more. You walk the tanks, point to what looks good, and our staff weighs it in front of you. Then it travels to our kitchen via our signature <strong className="text-[#221E1A]">conveyor belt system</strong> — a theatrical, genuinely fun touch that's become part of the Oversea Seafood KL experience.
                </p>
                <p>
                  This outlet is <strong className="text-[#221E1A]">pork-free</strong> — a key distinction from our sister brand Oversea Palace Seafood. Everyone's welcome at our table.
                </p>
              </div>
              {/* Pork-free badge */}
              <div className="mt-6 inline-flex items-center gap-2 bg-[#0E7090]/10 border border-[#0E7090]/30 text-[#0E7090] text-sm font-semibold px-4 py-2 rounded-full">
                🚫🐷 Proudly Pork-Free
              </div>
            </div>
          </FadeReveal>
        </div>

        {/* Awards grid */}
        <FadeReveal>
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#221E1A] text-center mb-10"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            Award Highlights
          </h2>
        </FadeReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {awards.map((award, i) => (
            <FadeReveal key={award.title} delay={i * 0.1}>
              <div className="bg-white rounded-2xl border border-[#C99A3D]/20 p-6 h-full">
                <div className="text-2xl mb-3" aria-hidden>🏆</div>
                <h3
                  className="font-semibold text-[#221E1A] text-sm mb-2"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  {award.title}
                </h3>
                <p className="text-[#221E1A]/55 text-sm leading-relaxed">{award.body}</p>
              </div>
            </FadeReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
