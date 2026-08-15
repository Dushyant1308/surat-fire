"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides, site } from "@/lib/site";

export function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  const slide = heroSlides[index];

  return (
    <section className="container-site py-6 sm:py-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#f3f4f5_0%,#ebebec_45%,#f7f7f8_100%)] min-h-[520px] sm:min-h-[600px]">
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#33383c_1px,transparent_1px)] [background-size:18px_18px]" />
        <div className="absolute -right-16 top-10 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-charcoal/10 blur-3xl" />

        <div className="relative grid h-full gap-8 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-14">
          <div className="fade-up max-w-xl space-y-6" key={slide.title}>
            <p className="eyebrow">Fire Safety Excellence</p>
            <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl">{slide.title}</h1>
            <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">{slide.text}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/about/" className="btn-primary">
                Discover More
              </Link>
              <Link href="/services/" className="btn-ghost">
                Our Services
              </Link>
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center gap-8">
            <div className="relative mx-auto h-[88px] w-[240px] sm:h-[100px] sm:w-[280px]">
              <Image
                src="/logo.png"
                alt={site.name}
                fill
                sizes="280px"
                className="bg-transparent object-contain"
                priority
              />
            </div>

            <div className="grid w-full gap-3 sm:grid-cols-2">
              {heroSlides
                .filter((_, i) => i !== index)
                .slice(0, 2)
                .map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/70 bg-white/70 p-4 backdrop-blur">
                    <h3 className="text-sm font-bold text-charcoal">{item.title}</h3>
                    <Link href="/services/" className="mt-3 inline-flex text-xs font-bold text-brand">
                      Read More →
                    </Link>
                  </div>
                ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-6 flex items-center gap-2 sm:left-10">
          {heroSlides.map((item, i) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-8 bg-brand" : "w-2.5 bg-charcoal/25"
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-6 right-6 flex gap-2 sm:right-10">
          <button
            type="button"
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-white/80"
            onClick={() => setIndex((c) => (c - 1 + heroSlides.length) % heroSlides.length)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-white/80"
            onClick={() => setIndex((c) => (c + 1) % heroSlides.length)}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
