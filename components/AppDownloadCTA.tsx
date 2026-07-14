import { QRCodeSVG } from "qrcode.react";

const stores = [
  {
    name: "Google Play",
    label: "Android passenger app",
    href: "https://play.google.com/store/apps/details?id=com.cloudride.nigeria.passenger&pli=1",
    symbol: "▶",
  },
  {
    name: "App Store",
    label: "iPhone passenger app",
    href: "https://apps.apple.com/us/app/cloudride/id6776576767",
    symbol: "●",
  },
];

export default function AppDownloadCTA() {
  return (
    <section id="download" className="relative isolate overflow-hidden bg-[#2883be] py-20 sm:py-28">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div className="text-white">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#ffe0a5]">Your next ride is a tap away</p>
            <h2 className="mt-4 font-clash text-5xl font-bold leading-[.94] tracking-tight sm:text-6xl">Take CloudRide with you.</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-blue-100">Download the passenger app to request a ride, see your fare upfront, and move through the city with confidence.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stores.map((store) => (
              <div key={store.name} className="rounded-3xl bg-white p-5 shadow-xl shadow-[#0a1628]/15 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2883be]">Passenger app</p>
                    <h3 className="mt-1 font-clash text-2xl font-bold text-[#0a1628]">{store.name}</h3>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0a1628] text-sm text-[#faa831]">{store.symbol}</div>
                </div>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <a href={store.href} target="_blank" rel="noreferrer" aria-label={`Download the ${store.label} from ${store.name}`} className="rounded-full bg-[#0a1628] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#1d844b]">Download</a>
                  <div className="rounded-xl border border-slate-200 p-2">
                    <QRCodeSVG value={store.href} size={76} bgColor="#ffffff" fgColor="#0a1628" level="M" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
