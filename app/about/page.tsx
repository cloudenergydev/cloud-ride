import type { Metadata } from "next";
import Image from "next/image";

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'About Us',
  description: "We're building the infrastructure for modern urban mobility in Nigeria.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#f8fbff] text-[#0a1628]">
      <section className="bg-[#07192a] py-24 px-4 sm:px-6 lg:px-8 text-center text-white border-b border-white/10">
        <div className="max-w-4xl mx-auto animate-fade-up">
          <p className="text-sm font-semibold uppercase tracking-[.24em] text-[#faa831]">Built for modern Nigerian cities</p>
          <h1 className="mt-6 text-5xl font-clash font-bold leading-tight tracking-[-.03em] sm:text-6xl">Moving Nigeria forward with safer, smarter mobility.</h1>
          <p className="mt-6 text-lg leading-relaxed text-blue-200 sm:text-xl">CloudRide connects everyday riders, drivers, and communities through digital-first transportation, clean energy, and trusted city networks.</p>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div className="space-y-10">
            <div className="max-w-xl">
              <p className="text-sm font-bold uppercase tracking-[.24em] text-[#2883be]">Our story</p>
              <h2 className="mt-6 text-4xl font-clash font-bold tracking-tight text-[#0a1628] sm:text-5xl">A homegrown network for riders and drivers.</h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-slate-700">
              <p>CloudRide began with a simple idea: every Nigerian city should have access to dependable transportation without compromise. Today, our platform blends efficient ride booking, local support, and electrified infrastructure.</p>
              <p>From Lagos to Abuja, we are building mobility that respects time, cost, and the environment. Our team is dedicated to creating value for passengers, empowering drivers, and supporting communities through every trip.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                ["Fast matching", "Trips connect with verified drivers in minutes."],
                ["Clear pricing", "Transparent fares so riders choose with confidence."],
                ["Electric future", "Integrating EV charging and battery swap networks."],
              ].map(([title, description]) => (
                <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-[#0a1628]">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#0a1628] bg-white shadow-[16px_16px_0px_rgba(250,168,49,0.2)] min-h-[420px]">
            <Image src="/Team.png" alt="CloudRide team" fill className="object-cover" priority />
          </div>
        </div>
      </section>

      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-[.24em] text-[#faa831]">What we deliver</p>
            <h2 className="mt-6 text-4xl font-clash font-bold text-[#0a1628] sm:text-5xl">A platform designed for growth, access, and cleaner travel.</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {[
              ["App-first experience", "Passengers and drivers manage rides, payments, and support in one streamlined app."],
              ["Regional scale", "Local teams working across communities to improve coverage and service quality."],
              ["Sustainable expansion", "Electric vehicles, charge stations, and battery swaps helping Nigeria move greener."],
            ].map(([title, description]) => (
              <div key={title} className="rounded-[2rem] border border-[#0a1628] bg-[#f8fbff] p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-2xl font-clash font-bold text-[#0a1628] mb-4">{title}</h3>
                <p className="text-slate-700 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07192a] text-white">
        <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div className="space-y-8">
            <p className="text-sm font-semibold uppercase tracking-[.24em] text-[#faa831]">Our impact</p>
            <h2 className="text-4xl font-clash font-bold tracking-tight sm:text-5xl">Better journeys start with better infrastructure.</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-blue-100">We are growing our network of app users, drivers, and energy partners so that urban mobility works for everyone. This is the future we are building, one ride at a time.</p>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["420k+", "trips completed"],
                ["95%", "on-time reliability"],
                ["60+", "cities served soon"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                  <p className="text-3xl font-clash font-bold text-white">{value}</p>
                  <p className="mt-2 text-sm text-blue-100">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#1d844b]/10 shadow-2xl shadow-black/30 aspect-[4/3] min-h-[380px]">
            <Image src="/E Mobility Banner 1353x899.png" alt="CloudRide electric mobility" fill className="object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
