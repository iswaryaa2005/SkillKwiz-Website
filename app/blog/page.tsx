"use client";

import Image from "next/image";

const featured = [
  { title: "The Importance of Upskilling in Today's Job Market", link: "Why Upskilling Matters in 2025" },
  { title: "How Gamified Learning Enhances Skill Retention", link: "The Psychology Behind Gamification" },
  { title: "Soft Skills vs. Hard Skills: What Matters More?", link: "The Difference Between Soft and Hard Skills" },
];

const secondary = [
  { img: 4, title: "Top 10 Tech Skills That Can Land You a High-Paying Job", text: "Why Tech Skills Are Essential in 2025" },
  { img: 5, title: "How to Stay Motivated While Learning New Skills", text: "Why Motivation Is Key to Skill Development" },
];

const articles = [
  { img: 6, title: "The Future of Online Learning" },
  { img: 7, title: "5 Essential Skills to Boost Your Career in 2025" },
  { img: 8, title: "How Gamification Enhances Learning & Engagement" },
  { img: 1, title: "5 Essential Skills to Boost Your Career in 2025" },
  { img: 4, title: "The Power of Microlearning" },
  { img: 2, title: "Revolutionizing the Way We Learn" },
];

function download(title: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([`SkillKwiz\n${title}\nThis is a dummy file.`], { type: "text/plain" }));
  a.download = `${title.replace(/\s+/g, "-")}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
}

export default function BlogPage() {
  return (
    <div className="bg-white text-[#272727] pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-3">Mastering Knowledge & Growth</h2>
          <p>In a world of constant change, continuous learning is the key to success...</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <div key={p.link}>
              <Image src={`/images/blogpage/${i + 1}.png`} alt={p.title} width={380} height={300} className="w-full h-64 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-1">{p.title}</h3>
              <button onClick={() => download(p.link)} className="text-left text-sm font-medium text-[#00418d] underline">
                {p.link}
              </button>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {secondary.map((p) => (
            <div key={p.img}>
              <Image src={`/images/blogpage/${p.img}.png`} alt={p.title} width={580} height={240} className="w-full h-60 object-cover mb-4" />
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.text}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-4">Mastering Knowledge & Growth</h2>
          <p className="max-w-4xl mb-8">
            Knowledge is the foundation of growth. Embrace new ideas, sharpen your skills, and stay
            inspired with insights that empower you to achieve more in both your personal and
            professional journey.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((a) => (
              <div key={a.img} className="flex gap-4">
                <Image src={`/images/blogpage/${a.img}.png`} alt={a.title} width={96} height={96} className="w-24 h-24 object-cover" />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Trends to Watch in 2025</p>
                  <h3 className="text-lg font-bold">{a.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}