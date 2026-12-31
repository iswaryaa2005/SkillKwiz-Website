import Link from "next/link";

const cards = [
  {
    title: "Skill Library",
    img: "books.gif",
    tilt: "md:-rotate-3",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
  },
  {
    title: "Secure Testing",
    img: "guard.gif",
    tilt: "",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
  },
  {
    title: "Flexible Pricing",
    img: "dollar.gif",
    tilt: "md:rotate-3",
    text: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
  },
];

export default function WhyChooseSection() {
  return (
    <section
      className="py-10 px-6 text-white text-center bg-cover bg-center"
      style={{ backgroundImage: "url(/images/homepage/why_choose_banner_2.png)" }}
    >
      <h2 className="text-3xl font-bold mb-2">
        Why Choose Skill<span className="text-[#f73e5d]">Kwiz</span> ?
      </h2>
      <p className="max-w-3xl mx-auto text-sm mb-8">
        Discover our unique value propositions designed to enhance your recruitment strategy.
        <br />
        Experience the difference SkillKwiz can make in your organization.
      </p>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {cards.map((c) => (
          <div
            key={c.title}
            className={`bg-white text-gray-700 rounded-lg shadow-lg p-6 transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 ${c.tilt}`}
          >
            <img
              src={`/images/homepage/${c.img}`}
              alt=""
              className="w-20 h-20 mx-auto mb-3 rounded-full bg-[#c3dfff] object-cover"
            />
            <h3 className="text-[#00418d] text-xl font-bold mb-3">{c.title}</h3>
            <p className="text-sm">{c.text}</p>
          </div>
        ))}
      </div>

      <div className="relative mt-10">
        <img
          src="/images/homepage/home_globe.gif"
          alt=""
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-56 opacity-40"
        />
        <div className="relative">
          <h3 className="text-2xl font-bold mb-3">Join the Talent Revolution</h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm">
            Take the first step towards transforming your hiring process. Make selections in line
            with our tried and tested platform.
          </p>
          <Link href="/services" className="inline-block bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}