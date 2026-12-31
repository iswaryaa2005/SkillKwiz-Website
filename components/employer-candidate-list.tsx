"use client";

import { useState } from "react";

const candidates = [
  { name: "K. Pradeep Kishor", color: "bg-green-600", initial: "P" },
  { name: "Manoj", color: "bg-yellow-600", initial: "M" },
  { name: "Kasiro", color: "bg-teal-600", initial: "K" },
  { name: "Ravi", color: "bg-blue-800", initial: "R" },
];
const skills = ["C#", "Java", "SQL"];

function downloadReport(name: string) {
  const text = `SkillKwiz Sample Report\nCandidate: ${name}\nSkills: ${skills.join(", ")}\nPercentile Score: 85`;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  link.download = `${name}-report.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function EmployerCandidateList() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [checked, setChecked] = useState<string[]>([]);

  const list = candidates.filter(
    (c) =>
      `${c.name} ${skills.join(" ")} Bangalore`.toLowerCase().includes(query.toLowerCase()) &&
      checked.every((s) => skills.includes(s))
  );

  return (
    <div className="text-white">
      <form
        onSubmit={(e) => { e.preventDefault(); setQuery(text); }}
        className="flex flex-wrap items-center gap-3 bg-[#1a2b4a] rounded-full px-4 py-3 mb-6"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Name, skill or location"
          className="flex-1 bg-transparent focus:outline-none"
        />
        <button type="button" onClick={() => { setText(""); setQuery(""); setChecked([]); }}>Clear</button>
        <button className="bg-[#00bcd4] px-6 py-1 rounded-full">Search</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[#4a63b3] rounded-lg p-4 h-fit">
          <h3 className="text-lg mb-3">Skills</h3>
          {[...skills, "Python"].map((s) => (
            <label key={s} className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={checked.includes(s)}
                onChange={() =>
                  setChecked(checked.includes(s) ? checked.filter((x) => x !== s) : [...checked, s])
                }
              />
              {s}
            </label>
          ))}
        </div>

        <div className="md:col-span-3 space-y-4">
          {list.length === 0 && <p>No candidates found.</p>}
          {list.map((c) => (
            <div key={c.name} className="flex flex-wrap items-center gap-4 bg-[#4a63b3]/80 rounded-lg p-4">
              <div className={`w-12 h-12 rounded-full ${c.color} flex items-center justify-center text-2xl font-bold`}>
                {c.initial}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-medium">{c.name}</h3>
                <p className="text-gray-300">SkillKwiz</p>
                <p className="text-sm">Skills: {skills.join(", ")} | Percentile Score: 85 | Bangalore</p>
              </div>
              <button onClick={() => downloadReport(c.name)} className="bg-[#00bcd4] px-4 py-2 rounded-lg">
                View Report
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}