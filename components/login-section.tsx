"use client"

import Image from "next/image"

export default function LoginSection() {
  const input =
    "w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"

  return (
    <section className="py-12 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - image */}
          <div className="w-full md:w-1/2 relative min-h-[300px] bg-white">
            <Image
              src="/images/homepage/call-center.png"
              alt="Candidates taking assessments"
              fill
              className="object-contain p-4"
            />
          </div>

          {/* Right side - login form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8">
            <h2 className="text-xl font-bold text-white mb-6">Sign in to Skill Kwiz</h2>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input type="email" required placeholder="Email" className={input} />
              <input type="password" required placeholder="Password" className={input} />

              <div className="flex items-center justify-between text-white">
                <label className="flex items-center">
                  <input type="checkbox" className="h-4 w-4 mr-2" />
                  Remember me
                </label>
                <a href="#" className="hover:underline">Forget Password?</a>
              </div>

              <button type="submit" className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium">
                Sign In
              </button>

              <div className="text-center text-white">
                <p className="mb-2">— Or Login with —</p>
                <div className="flex justify-center gap-4">
                  <button type="button" className="rounded-full bg-white px-4 py-2 text-black">Google</button>
                  <button type="button" className="rounded-full bg-white px-4 py-2 text-black">Apple</button>
                </div>
              </div>

              <p className="text-center text-white">
                New user?{" "}
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("open-signup"))}
                  className="font-bold text-yellow-400 underline"
                >
                  Sign Up
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}