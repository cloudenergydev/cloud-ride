import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white pt-20 pb-10 border-t-4 border-[#faa831]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          
          <div>
            <h4 className="font-clash font-bold text-2xl mb-8 uppercase text-[#faa831]">Company</h4>
            <ul className="space-y-4 font-medium text-lg">
              <li><Link href="/" className="hover:text-[#2883be] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#2883be] transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-[#2883be] transition-colors">Contact</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#2883be] transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-clash font-bold text-2xl mb-8 uppercase text-[#faa831]">Services</h4>
            <ul className="space-y-4 font-medium text-lg text-gray-400">
              <li>Ride with Car</li>
              <li>Ride with Bike</li>
              <li>Ride with Tricycle</li>
              <li className="text-white font-bold">Cloud Energy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-clash font-bold text-2xl mb-8 uppercase text-[#faa831]">Connect</h4>
            <div className="flex space-x-6">
              <a href="#" aria-label="Instagram" className="text-white hover:text-[#faa831] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="text-white hover:text-[#faa831] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="text-white hover:text-[#faa831] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-white hover:text-[#faa831] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-medium">
          <p>Cloud Energy 2026 © CloudRide.</p>
          <p className="mt-2 md:mt-0 uppercase tracking-widest text-xs">All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}