"use client";

import Image from "next/image";

const cards = [
  { title: "OUR VISION", img: "eye.gif" },
  { title: "OUR MISSION", img: "mission.gif" },
  { title: "OUR PURPOSE", img: "purpose.gif" },
];
const cardText =
  "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.";

export default function AboutPage() {
  return (
    <div className="bg-white text-[#272727]">
      <style>{`@keyframes floatImg { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }`}</style>

      <section className="relative overflow-hidden bg-[#00418d] text-white pt-24 pb-12 px-6 text-center">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>
        <div className="relative">
          <h1 className="text-4xl md:text-5xl font-bold my-6">ELEVATE YOUR BUSINESS</h1>
          <p className="max-w-3xl mx-auto text-sm mb-8">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust, Respect And Security.
            Our Objective Is To Provide You With Accurate Insights Into The Skill Levels Of Your Current
            And Prospective Workforce.
          </p>
          <button
            onClick={() => window.dispatchEvent(new Event("open-signup"))}
            className="bg-[#f73e5d] px-8 py-3 rounded-md font-medium"
          >
            Sign Up
          </button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div key={c.title} className="flex flex-col items-center text-center p-6 rounded-lg shadow-lg hover:bg-[#00418d] hover:text-white transition-colors">
            <Image src={`/images/aboutpage/${c.img}`} alt={c.title} width={200} height={200} unoptimized className="w-auto h-24 object-contain mb-4" />
            <h3 className="font-bold">{c.title}</h3>
            <p className="text-sm mt-3">{cardText}</p>
          </div>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8 items-center">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-[#00418d] mb-4">Who We Are ?</h2>
          <p className="mb-4">We are your partner in skill assessment. Our expertise lies in assessing skill levels in people and quantifying them...</p>
          <p className="text-sm mb-3">"SkillKwiz has a single purpose and that is to create stakeholder value..."</p>
          <p className="text-sm">-Venugopal B A<br />CEO, SkillKwiz</p>
        </div>
        <div className="md:w-1/2 flex justify-center gap-4 py-4">
          {[0, 1, 2].map((i) => (
            <Image
              key={i}
              src={`/images/aboutpage/about_who_we_are-${i}.png`}
              alt="Team collaboration"
              width={100}
              height={300}
              className="w-1/3 max-w-[120px] h-auto rounded-lg"
              style={{ animation: `floatImg 3s ease-in-out ${i * 0.5}s infinite` }}
            />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3 bg-[#f73e5d] p-4 h-fit text-center text-white">
          <Image src="/images/aboutpage/Venugopal.png" alt="CEO" width={300} height={300} className="w-full h-auto" />
          <p className="pt-3 font-bold text-xl">CEO</p>
        </div>
        <div className="md:w-2/3 space-y-4">
          <p>Venugopal B A, a veteran leader in the IT industry with experience spanning 24 years in senior leadership roles, has chosen to take on the mantle of leading SkillKwiz. His understanding of one of the key challenges faced by the services sector gave birth to the vision that is SkillKwiz today.</p>
          <p>With a rich background in the technology industry, he aims to establish SkillKwiz as an AI first and foremost company. He is poised to take SkillKwiz to its next level of growth by turning it into a company that is shaped entirely by the market it serves.</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-8">
        <video className="w-full h-auto rounded-lg" controls playsInline preload="metadata">
          <source src="/images/aboutpage/about_video.mp4#t=1" type="video/mp4" />
        </video>
      </section>
    </div>
  );
}