"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [popup, setPopup] = useState<"none" | "form" | "thanks">("none");
  const pathname = usePathname();
  const color = (href: string) =>
    pathname === href ? "text-yellow-400 font-semibold" : "text-white";
  const signUp = () => {
    setOpen(false);
    setPopup("form");
  };

  useEffect(() => {
    const show = () => setPopup("form");
    window.addEventListener("open-signup", show);
    return () => window.removeEventListener("open-signup", show);
  }, []);

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="w-full md:w-11/12 lg:w-4/5 xl:w-3/5 mx-auto bg-[#335f92] text-white rounded-b-3xl">
        <div className="flex items-center justify-between px-6 py-2">
          <Link href="/" className="flex items-center gap-2 rounded-xl bg-white px-3 py-1">
            <Image src="/images/logo.png" alt="SkillKwiz logo" width={48} height={40} className="h-9 w-auto" />
            <span className="flex flex-col">
              <span className="text-xl leading-6 font-bold text-[#5b1a5e]">SkillKwiz</span>
              <span className="text-[10px] leading-3 text-gray-700">How much do you know?</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={color(l.href)}>{l.label}</Link>
            ))}
            <button onClick={signUp} className="rounded-full bg-rose-500 px-5 py-2 font-semibold">Sign Up</button>
          </div>

          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="md:hidden flex flex-col items-center gap-4 pb-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={color(l.href)} onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <button onClick={signUp}>Sign Up</button>
          </div>
        )}
      </nav>

      {popup !== "none" && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 px-4">
          <div className="relative w-full max-w-sm rounded-xl bg-white p-8 text-black">
            <button onClick={() => setPopup("none")} className="absolute right-3 top-3" aria-label="Close">
              <X />
            </button>

            {popup === "form" ? (
              <form onSubmit={(e) => { e.preventDefault(); setPopup("thanks"); }} className="space-y-4">
                <h2 className="text-2xl font-bold">Sign Up</h2>
                <input required placeholder="Name" className="w-full rounded border p-2" />
                <input required type="email" placeholder="Email" className="w-full rounded border p-2" />
                <input required type="password" placeholder="Password" className="w-full rounded border p-2" />
                <button className="w-full rounded bg-rose-500 p-2 font-semibold text-white">Create account</button>
              </form>
            ) : (
              <p className="text-center text-xl font-bold">Thank you for signing up!</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}