import Image from "next/image";
import Hero from "@/components/Hero";
import VehicleShowcase from "@/components/VehicleShowcase";
import AppDownloadCTA from "@/components/AppDownloadCTA";

const benefits = [
  ["01", "Matched in moments", "Request a ride and connect with a nearby driver without the wait."],
  ["02", "Know your fare", "Clear, upfront pricing helps you choose with confidence."],
  ["03", "Ride with confidence", "Every trip is supported by verified drivers and in-app support."],
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-[#2883be]">Made for the everyday</p>
              <h2 className="mt-4 font-clash text-4xl font-bold tracking-tight text-[#0a1628] sm:text-5xl">Getting around should feel simple.</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">CloudRide brings dependable mobility to the moments that matter—from the morning commute to a last-minute trip across town.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 lg:pt-8">
              {benefits.map(([number, title, description]) => (
                <div key={number} className="border-t-2 border-[#0a1628] pt-5">
                  <p className="font-clash text-lg font-bold text-[#faa831]">{number}</p>
                  <h3 className="mt-6 font-clash text-xl font-bold text-[#0a1628]">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <VehicleShowcase />

      <section className="overflow-hidden bg-[#07192a] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-3xl bg-[#1d844b] lg:order-1">
            <Image src="/box-grey-front.png" alt="CloudRide vehicle" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07192a]/45 to-transparent" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#faa831]">More than a ride</p>
            <h2 className="mt-4 max-w-lg font-clash text-4xl font-bold tracking-tight text-white sm:text-5xl">Built to keep your city moving.</h2>
            <div className="mt-9 space-y-6">
              {[["Reliable options", "Choose the ride that fits your route, timing, and budget."], ["A better experience", "Simple booking, helpful support, and a trip designed around you."], ["A cleaner future", "We are investing in electric mobility for the roads ahead."]].map(([title, text]) => (
                <div key={title} className="flex gap-4 border-b border-white/15 pb-6 last:border-0">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#faa831] text-xs font-bold text-[#0a1628]">✓</span>
                  <div><h3 className="font-clash text-xl font-bold text-white">{title}</h3><p className="mt-1 leading-relaxed text-blue-100">{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AppDownloadCTA />
    </>
  );
}
