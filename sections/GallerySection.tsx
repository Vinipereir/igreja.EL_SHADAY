"use client";

import Image from "next/image";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const galleryItems = [
  { src: "/images/gallery-1.svg", title: "Worship night" },
  { src: "/images/gallery-2.svg", title: "Prayer room" },
  { src: "/images/gallery-3.svg", title: "Community moments" },
  { src: "/images/gallery-4.svg", title: "Baptism day" },
  { src: "/images/gallery-5.svg", title: "Creative worship" },
  { src: "/images/gallery-6.svg", title: "Sunday gathering" },
];

export default function GallerySection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl space-y-12 px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="Captured worship moments"
            description="A glimpse into the sounds, lights, and stories shaping our community."
          />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <Reveal key={item.src} delayMs={index * 80}>
              <button
                type="button"
                className="group relative overflow-hidden rounded-[22px] border border-white/10"
                onClick={() => setActive(index)}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  width={520}
                  height={520}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 golden-overlay opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-4 left-4 text-sm font-semibold tracking-wide text-white/90 opacity-0 transition duration-300 group-hover:opacity-100">
                  {item.title}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
          <button
            className="absolute inset-0 modal-backdrop"
            aria-label="Close preview"
            onClick={() => setActive(null)}
          />
          <div className="relative w-full max-w-5xl animate-zoom-in">
            <button
              className="absolute -top-10 right-0 text-sm uppercase tracking-[0.3em] text-white/70"
              onClick={() => setActive(null)}
            >
              Close
            </button>
            <div className="modal-panel overflow-hidden rounded-[28px] bg-black">
              <Image
                src={galleryItems[active].src}
                alt={galleryItems[active].title}
                width={1400}
                height={900}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
