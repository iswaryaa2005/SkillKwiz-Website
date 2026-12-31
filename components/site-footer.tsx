"use client";

function download(name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([`SkillKwiz ${name} - this is a dummy file.`], { type: "text/plain" }));
  a.download = `SkillKwiz-${name}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function Dummy({ name }: { name: string }) {
  return (
    <button type="button" onClick={() => download(name)} className="hover:underline">
      {name}
    </button>
  );
}

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
];

export default function Footer() {
  return (
    <footer className="bg-[#003b8e] text-white text-sm">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-4">About Us</h3>
          <p className="mb-4">
            SkillKwiz is at the forefront of transforming recruitment with innovative assessment
            solutions and best-in-class support.
          </p>
          <Dummy name="Contact" />
          <span className="mx-2">|</span>
          <Dummy name="Sales" />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:underline">{l.label}</a>
              </li>
            ))}
            <li><Dummy name="Resources" /></li>
            <li><Dummy name="Investors" /></li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
          <p>Address: 5th Block,<br />Jayanagar, Bangalore 560041</p>
          <p>Email: <a href="mailto:info@skillkwiz.com" className="hover:underline">info@skillkwiz.com</a></p>
          <p>Phone: <a href="tel:+919740377330" className="hover:underline">+91-9740377330</a></p>
        </div>
      </div>

      <div className="border-t border-blue-700 py-4 text-center">Copyright © 2025</div>
    </footer>
  );
}