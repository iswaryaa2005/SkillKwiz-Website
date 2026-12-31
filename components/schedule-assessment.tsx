"use client";

import { useState } from "react";
import { Info } from "lucide-react";

const companies = ["Microsoft", "Google", "Amazon", "Facebook"];
const field = "w-full bg-[#333333] rounded px-4 py-3 text-white";

const dropdowns = [
  { label: "Select Country", first: "", options: ["India", "United States", "United Kingdom"] },
  { label: "Select Zip Code", first: "Enter your area's Zip code", options: ["110001", "110002"] },
  { label: "Select Testing Centre", first: "Enter your Centre", options: ["Centre 1", "Centre 2"] },
];

export default function ScheduleAssessment() {
  const [company, setCompany] = useState("Microsoft");
  const [done, setDone] = useState(false);

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">Schedule Assessment</h1>
      <p className="text-center text-gray-200 mb-6">Register for your preferred skill assessment slot</p>

      <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-6">
        <p className="text-center text-lg">
          Great!! Multiple employers have authorised you to take a skill assessment with
          SkillKwiz. Choose one. You can revisit this page to schedule for others.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {companies.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCompany(c)}
              className={`rounded px-4 py-3 bg-[#333333] border-2 ${company === c ? "border-green-500" : "border-transparent"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="bg-[#2d5184]/80 rounded-lg p-4 flex gap-3">
          <Info className="w-6 h-6 shrink-0" />
          <p>{company} has authorized you to take an assessment for C#, SQL Server, Web2.0, and React.</p>
        </div>

        {dropdowns.map((d) => (
          <label key={d.label} className="block">
            <span className="block mb-2">{d.label}</span>
            <select required className={field}>
              {d.first && <option value="">{d.first}</option>}
              {d.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        ))}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="block mb-2">Select a Date</span>
            <input type="date" required className={`${field} [color-scheme:dark]`} />
          </label>
          <label className="block">
            <span className="block mb-2">Select Time</span>
            <input type="time" required className={`${field} [color-scheme:dark]`} />
          </label>
        </div>

        <div className="flex justify-center">
          <button className="px-20 py-2 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84]">Submit</button>
        </div>
      </form>

      {done && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4">
          <div className="rounded-xl bg-white p-8 text-center text-black">
            <p className="text-xl font-bold mb-2">Thank you!</p>
            <p className="mb-4">Your {company} assessment has been scheduled.</p>
            <button onClick={() => setDone(false)} className="rounded bg-[#335f92] px-6 py-2 text-white">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}