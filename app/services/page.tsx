"use client";

import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

const panel = "bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8";

const tabs = [
  { id: "profile", label: "Profile" },
  { id: "assessment", label: "Assessment Request" },
  { id: "candidates", label: "Candidate List" },
] as const;

export default function ServicesPage() {
  const [userType, setUserType] = useState<"employer" | "employee" | null>(null);
  const [success, setSuccess] = useState(false);
  const [employeeScreen, setEmployeeScreen] = useState<"registration" | "assessment">("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  const handleLogin = (type: "employer" | "employee") => {
    setUserType(type);
    setSuccess(false);
    setEmployeeScreen("registration");
    setEmployerScreen("registration");
  };

  let content;

  if (!userType) {
    content = (
      <div className={`${panel} max-w-md mx-auto`}>
        <LoginForm onLogin={handleLogin} />
      </div>
    );
  } else if (success) {
    content = (
      <div className={panel}>
        <SuccessMessage
          title="Registration Successful!"
          message={`Your ${userType} account has been created successfully.`}
          buttonText={userType === "employee" ? "Continue to Assessment" : "Continue to Profile"}
          onContinue={() => {
            setSuccess(false);
            if (userType === "employee") setEmployeeScreen("assessment");
            else setEmployerScreen("profile");
          }}
        />
      </div>
    );
  } else if (userType === "employee") {
    content = (
      <>
        {employeeScreen === "assessment" && (
          <button
            onClick={() => setEmployeeScreen("registration")}
            className="text-white mb-4"
            aria-label="Back"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
        )}
        <div className={panel}>
          {employeeScreen === "registration" ? (
            <EmployeeRegistration onNext={() => setSuccess(true)} />
          ) : (
            <ScheduleAssessment />
          )}
        </div>
      </>
    );
  } else if (employerScreen === "registration") {
    content = (
      <div className={panel}>
        <EmployerRegistration onSubmit={() => setSuccess(true)} />
      </div>
    );
  } else {
    content = (
      <>
        <div className="grid grid-cols-3 gap-1 bg-[#b8bdc7] rounded-lg mb-4">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setEmployerScreen(t.id)}
              className={`py-3 px-4 text-white font-medium rounded-lg ${
                employerScreen === t.id ? "bg-[#2d5184]" : ""
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className={panel}>
          {employerScreen === "profile" && <EmployerProfile />}
          {employerScreen === "assessment" && <EmployerAssessmentRequest />}
          {employerScreen === "candidates" && <EmployerCandidateList />}
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#050e2d] pt-24 pb-10">
      <div className="container mx-auto px-4 max-w-5xl">{content}</div>
    </div>
  );
}