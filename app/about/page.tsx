import type { Metadata } from "next";

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'About Us',
  description: "We're building the infrastructure for modern urban mobility in Nigeria.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-r from-[var(--color-hero-start)] to-[var(--color-hero-end)] py-24 px-4 sm:px-6 lg:px-8 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-50 mix-blend-overlay"></div>
        <div className="max-w-3xl mx-auto animate-fade-up relative z-10">
          <h1 className="text-5xl font-clash font-bold mb-6">Moving Nigeria Forward</h1>
          <p className="text-xl text-blue-100">We're building the infrastructure for modern urban mobility in Nigeria.</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-clash font-bold text-[#0a1628] mb-6">Our Story</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6">
                CloudRide was founded with one mission: to make reliable, affordable transportation accessible to every Nigerian city dweller. Starting in Abuja, we're building a platform that connects drivers and passengers with speed, safety, and dignity.
              </p>
              <p>
                We believe movement is opportunity — and we're here to unlock it. Backed by Cloud Energy, we are not just thinking about today's commute, but tomorrow's sustainable infrastructure.
              </p>
            </div>
          </div>
          
          {/* Image Placeholder */}
          <div className="h-[500px] bg-gray-100 rounded-3xl relative overflow-hidden border border-gray-200">
            <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400">
              <span className="text-6xl mb-4">📸</span>
              <p className="font-clash font-medium">Team / City Photo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Offered */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#f4f6f9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-clash font-bold text-[#0a1628]">The CloudRide Ecosystem</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="text-4xl mb-6">🚗</div>
              <h3 className="text-2xl font-clash font-bold text-[#0a1628] mb-4">CloudRide App</h3>
              <p className="text-gray-600">Passenger and driver apps for on-demand ride-hailing across Nigeria, ensuring seamless connections.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="text-4xl mb-6">⚡</div>
              <h3 className="text-2xl font-clash font-bold text-[#0a1628] mb-4">Charge Stations</h3>
              <p className="text-gray-600">EV charging infrastructure rolling out across key Nigerian locations in 2026, powered by Cloud Energy.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="text-4xl mb-6">🔋</div>
              <h3 className="text-2xl font-clash font-bold text-[#0a1628] mb-4">Battery Swap Stations</h3>
              <p className="text-gray-600">Fast battery exchange for electric bikes and tricycles, reducing downtime and maximizing earnings for drivers.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}