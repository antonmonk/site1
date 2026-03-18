"use client";

import { useEffect, useState } from "react";

const images = [
  "/images/cover.jpg",
  "/images/section-1.jpg",
  "/images/section-2.jpg",
  "/images/section-3.jpg",
  "/images/section-4.jpg",
  "/images/section-5.jpg",
  "/images/section-6.jpg",
  "/images/section-7.jpg",
  "/images/section-8.jpg",
  "/images/section-9.jpg",
  "/images/section-10.jpg",
];

export default function Home() {
  const [lang, setLang] = useState("en");
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      let closestIndex = 0;
      let smallestDistance = Infinity;

      images.forEach((_, index) => {
        const section = document.getElementById(`section-${index}`);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const viewportCenter = window.innerHeight / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);

        if (distance < smallestDistance) {
          smallestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveSlide(closestIndex);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <main className="bg-black min-h-screen py-6 md:py-10 lg:py-16">
      {images.map((image, index) => (
        <section
          key={index}
          id={`section-${index}`}
          className="px-4 md:px-8 lg:px-16 xl:px-24 mb-6 md:mb-10 lg:mb-16"
        >
          <div className="w-full overflow-hidden rounded-lg">
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="block w-full h-auto"
            />
          </div>
        </section>
      ))}

      <div className="fixed right-3 md:right-5 lg:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2 md:gap-3 lg:gap-4 z-50">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              document
                .getElementById(`section-${index}`)
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border border-white/70 transition ${
              activeSlide === index
                ? "bg-white scale-125"
                : "bg-transparent hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="fixed top-6 right-6 flex gap-3 z-50">
        <button
          onClick={() => setLang("en")}
          className={`w-10 h-10 rounded-full border border-white flex items-center justify-center text-lg transition ${
            lang === "en" ? "bg-white text-black" : "bg-black/40 text-white"
          }`}
          aria-label="English"
        >
          🇬🇧
        </button>

        <button
          onClick={() => setLang("it")}
          className={`w-10 h-10 rounded-full border border-white flex items-center justify-center text-lg transition ${
            lang === "it" ? "bg-white text-black" : "bg-black/40 text-white"
          }`}
          aria-label="Italian"
        >
          🇮🇹
        </button>
      </div>
    </main>
  );
}