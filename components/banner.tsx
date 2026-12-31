"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const slides = [
  { title: "Skill Assessment", file: "Drivers License.jpg" },
  { title: "Quiz Excellence", file: "Pick - Laptop.jpg" },
  { title: "Learning Journey", file: "Secure Center.jpg" },
  { title: "Hiring Simplified", file: "Skill Library.jpg" },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const go = (step: number) => setCurrent((current + step + slides.length) % slides.length);

  useEffect(() => {
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), 4000);
    return () => clearTimeout(timer);
  }, [current]);

  const arrow = "absolute top-1/2 h-10 w-10 rounded-full bg-white text-2xl text-[#00418d] shadow";

  return (
    <section className="relative mt-20 w-full h-[50vw] max-h-[80vh] min-h-[260px] overflow-hidden bg-white">
      <Image
        src={`/images/homepage/Carousel/${slides[current].file}`}
        alt={slides[current].title}
        fill
        priority
        className="object-contain"
      />
      <h1 className="absolute left-6 md:left-16 top-8 bg-gradient-to-r from-blue-700 to-yellow-400 bg-clip-text text-transparent text-3xl md:text-5xl font-bold">
        {slides[current].title}
      </h1>
      <button onClick={() => go(-1)} aria-label="Previous slide" className={`${arrow} left-4`}>‹</button>
      <button onClick={() => go(1)} aria-label="Next slide" className={`${arrow} right-4`}>›</button>
    </section>
  );
}