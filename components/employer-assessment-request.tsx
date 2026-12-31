"use client";

import { useState } from "react";

const field = "w-full bg-[#333333] rounded px-4 py-3 text-white placeholder-gray-400";

function Select({ options }: { options: string[] }) {
  return (
    <select className={field}>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
}

export default function EmployerAssessmentRequest() {
  const [skills, setSkills] = useState(["C++", "Python"]);
  const [done, setDone] = useState(false);

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-6">Employer Skill Assessment Request</h1>

      <form
        onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); setDone(true); }}
        className="space-y-5"
      >
        <p>Candidate Name</p>
        <div className="grid md:grid-cols-2 gap-4">
          <input required placeholder="First Name" className={field} />
          <input required placeholder="Last Name" className={field} />
        </div>

        <p>Candidate Email</p>
        <input required type="email" placeholder="Enter Email" className={field} />

        <p>Candidate Phone</p>
        <input required type="tel" pattern="[0-9]{10}" title="Enter 10 digits" placeholder="Enter Phone No." className={field} />

        <p>Candidate ID</p>
        <Select options={["PAN Card", "Aadhar Card", "Voter ID", "Passport"]} />

        <p>Upload Resume <span className="text-red-400">*</span></p>
        <input required type="file" accept=".pdf,.doc,.docx" className={field} />

        <p>Skills</p>
        <div className="grid md:grid-cols-2 gap-4">
          <Select options={["Job Family", "IT", "Accounting", "Finance", "Law", "Pharmacy", "Architecture"]} />
          <Select options={["Skills Family", "Programming Languages", "Frameworks", "Databases"]} />
        </div>
        <div className="flex flex-wrap gap-2 bg-[#333333] rounded p-4">
          {skills.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setSkills(skills.filter((x) => x !== s))}
              className="bg-white text-black px-3 py-1 rounded-full text-sm"
            >
              {s} ×
            </button>
          ))}
        </div>

        <p>Cost Unit</p>
        <div className="grid md:grid-cols-2 gap-4">
          <Select options={["HR", "Finance", "Operations"]} />
          <Select options={["Talent Acquisition", "Recruitment", "Staffing"]} />
        </div>
        <Select options={["TA-BU1", "TA-BU2", "TA-BU3"]} />

        <p>Credit Cards</p>
        <Select options={["ICICI Card", "HDFC Card", "SBI Card", "Axis Card"]} />

        <label className="flex gap-2 text-sm">
          <input required type="checkbox" />
          I authorize Delos Infosystems Private Limited to debit the credit card account stated above
          for US $40 as payment for conducting the skill assessment of specified job candidate.
        </label>

        <div className="flex justify-center">
          <button className="px-20 py-2 rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84]">Submit</button>
        </div>
      </form>

      {done && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4">
          <div className="rounded-xl bg-white p-8 text-center text-black">
            <p className="text-xl font-bold mb-2">Thank you!</p>
            <p className="mb-4">Your assessment request has been submitted.</p>
            <button onClick={() => setDone(false)} className="rounded bg-[#335f92] px-6 py-2 text-white">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}