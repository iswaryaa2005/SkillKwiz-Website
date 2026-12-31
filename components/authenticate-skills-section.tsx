import Image from "next/image";

function Photo({ n }: { n: number }) {
  return (
    <Image
      src={`/images/homepage/skills_${n}.png`}
      alt={`Skill assessment ${n}`}
      width={300}
      height={450}
      className="w-1/2 h-auto object-contain"
      style={{ animation: `float 3s ease-in-out ${n * 0.4}s infinite` }}
    />
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="bg-white py-10 px-6">
      <style>{`@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }`}</style>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="flex items-center gap-4">
          <Photo n={1} />
          <Photo n={2} />
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#00418d] mb-4">
            Authenticate Skills,
            <br />
            Simplify Hiring
          </h2>
          <p className="text-gray-700">
            SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our
            secure testing centers provide authenticated skill assessments, giving you instant access
            to verified reports—eliminating the need for lengthy technical interviews.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Photo n={3} />
          <Photo n={4} />
        </div>
      </div>
    </section>
  );
}