export default function HavenIQLandingPage() {
  return (
    <div className="bg-[#0A1A2F] text-white font-inter">
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-sora mb-4 text-white">
          Underwrite Tenants Like a Bank.
        </h1>
        <p className="text-xl md:text-2xl text-[#BAFBE4] mb-6">
          Rental Risk & Compliance Intelligence.
        </p>
        <p className="max-w-xl text-lg mb-8">
          Tenant screening only tells you data. HavenIQ predicts risk, detects fraud,
          and generates audit-safe approval records.
        </p>
        <div className="flex gap-4">
          <button className="bg-[#4AE3B5] text-[#0A1A2F] px-6 py-3 rounded-2xl font-bold text-lg">
            Join the Beta
          </button>
          <button className="border border-[#4AE3B5] px-6 py-3 rounded-2xl text-[#4AE3B5] text-lg">
            Watch a 60-second demo
          </button>
        </div>
        <div className="mt-12 w-full max-w-4xl h-64 bg-[#1B2B40] rounded-xl flex items-center justify-center text-[#4AE3B5]">
          [Dashboard Risk Score Mockup]
        </div>
      </section>
    </div>
  );
}