import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#07192a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_15%,rgba(40,131,190,.36),transparent_32%),radial-gradient(circle_at_80%_85%,rgba(250,168,49,.2),transparent_28%)]" />
      <div className="relative mx-auto grid min-h-[min(760px,calc(100vh-5rem))] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-20">
        <div className="animate-fade-up py-5 lg:py-12">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#faa831]">
            <span className="h-2 w-2 rounded-full bg-[#1d844b] shadow-[0_0_0_4px_rgba(29,132,75,.2)]" />
            Built for Nigeria
          </div>
          <h1 className="max-w-2xl font-clash text-5xl font-bold leading-[.91] tracking-[-.055em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Go where your day <span className="text-[#faa831]">takes you.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-blue-100 sm:text-xl">
            Dependable rides by car, bike, or tricycle—right when you need them, with fares you can see before you go.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/#download" className="rounded-full bg-[#faa831] px-8 py-4 text-center text-sm font-bold uppercase tracking-wide text-[#0a1628] transition hover:-translate-y-0.5 hover:bg-[#ffc15a]">
              Get the passenger app
            </Link>
            <Link href="/contact" className="rounded-full border border-white/30 px-8 py-4 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:border-white hover:bg-white hover:text-[#0a1628]">
              Partner with us
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-6 text-sm text-blue-100">
            <span><strong className="mr-2 text-white">Fast</strong> matching</span>
            <span><strong className="mr-2 text-white">Clear</strong> fares</span>
            <span><strong className="mr-2 text-white">Verified</strong> drivers</span>
          </div>
        </div>

        <div className="animate-fade-up delay-200 relative mx-auto w-full max-w-[570px] lg:max-w-none">
          <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[#faa831]/50 sm:h-40 sm:w-40" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-[#1d844b] shadow-2xl shadow-black/30 sm:rounded-[2.5rem]">
            <Image src="/Merkur Banner_740x740_2.jpg.jpeg" alt="CloudRide electric motorcycle" fill priority sizes="(max-width: 1024px) 90vw, 45vw" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07192a] via-[#07192a]/45 to-transparent p-6 pt-24 sm:p-8 sm:pt-32">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#faa831]">Move smarter</p>
              <p className="mt-2 max-w-sm font-clash text-2xl font-semibold leading-tight text-white">More ways to get through your city.</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/15 bg-white px-5 py-4 shadow-xl sm:-left-8 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2883be]">One simple app</p>
            <p className="mt-1 font-clash text-lg font-bold text-[#0a1628]">Book. Ride. Arrive.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
