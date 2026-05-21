import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center bg-[#0a1628] overflow-hidden border-b-2 border-[#faa831]">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-24 pb-16">
        
        {/* Left Content */}
        <div className="animate-fade-up">
          <div className="inline-block bg-[#2883be] text-white px-4 py-1.5 font-bold uppercase tracking-widest text-xs mb-8">
            Now live in Nigeria
          </div>
          <h1 className="text-6xl md:text-[5.5rem] font-clash font-bold text-white leading-[0.95] mb-8 uppercase">
            Your City.<br />
            <span className="text-[#faa831]">Your Ride.</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 font-light max-w-lg">
            Fast, safe, and affordable mobility solutions by car, bike, or tricycle.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link href="/#download" className="bg-[#faa831] text-[#0a1628] border-2 border-[#faa831] px-10 py-5 rounded-full font-bold uppercase text-center hover:bg-transparent hover:text-[#faa831] transition-colors">
              Ride Now
            </Link>
            <Link href="/contact" className="bg-transparent border-2 border-[#2883be] text-[#2883be] px-10 py-5 rounded-full font-bold uppercase text-center hover:bg-[#2883be] hover:text-white transition-colors">
              Drive with us
            </Link>
          </div>
        </div>

        {/* Right Content (Flat Phone Mockup) */}
        <div className="hidden lg:flex justify-end animate-fade-up delay-200">
          <div className="relative w-[340px] h-[680px] bg-[#0a1628] rounded-[3rem] border-4 border-[#faa831] flex flex-col overflow-hidden p-3">
            <div className="flex-1 bg-white rounded-[2.5rem] p-6 pt-16 flex flex-col relative overflow-hidden">
               {/* UI Elements */}
              <div className="w-full h-40 bg-[#f4f6f9] mb-4 flex items-center justify-center border-2 border-[#0a1628]">
                 <span className="text-4xl">🗺️</span>
              </div>
              <div className="w-full h-20 bg-[#2883be] mb-4 border-2 border-[#0a1628]"></div>
              <div className="w-full h-20 bg-[#1d844b] mb-4 border-2 border-[#0a1628]"></div>
              <div className="mt-auto w-full h-16 bg-[#0a1628] rounded-full flex items-center justify-center">
                <div className="w-1/3 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}