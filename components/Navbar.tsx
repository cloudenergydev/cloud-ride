"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../app/icon.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <Link href="/" className="flex-shrink-0 flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-2xl border border-[#0a1628]/10 bg-white shadow-sm">
              <Image src={logo} alt="CloudRide logo" fill className="object-cover" priority />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[.24em] text-[#0a1628]">CloudRide</p>
              <span className="text-xs text-slate-500">Ride-hailing Nigeria</span>
            </div>
          </Link>

          <div className="hidden md:flex space-x-10 items-center">
            <Link href="/" className="text-[#0a1628] font-bold uppercase text-sm hover:text-[#2883be] transition-colors">Home</Link>
            <Link href="/about" className="text-[#0a1628] font-bold uppercase text-sm hover:text-[#2883be] transition-colors">About</Link>
            <Link href="/contact" className="text-[#0a1628] font-bold uppercase text-sm hover:text-[#2883be] transition-colors">Contact</Link>
          </div>

          <div className="hidden md:flex">
            <Link href="/#download" className="bg-[#faa831] text-[#0a1628] px-8 py-3 rounded-full font-bold uppercase text-sm hover:bg-[#0a1628] hover:text-[#faa831] transition-colors border-2 border-transparent hover:border-[#0a1628]">
              Download App
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#0a1628]" aria-label="Toggle Menu">
              {isOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-20 right-0 w-full bg-[#0a1628] border-b-2 border-[#faa831] animate-fade-up">
          <div className="px-6 pt-4 pb-8 space-y-6 flex flex-col">
            <Link href="/" onClick={() => setIsOpen(false)} className="block text-2xl font-clash font-bold text-white uppercase">Home</Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className="block text-2xl font-clash font-bold text-white uppercase">About</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="block text-2xl font-clash font-bold text-white uppercase">Contact</Link>
            <Link href="/#download" onClick={() => setIsOpen(false)} className="bg-[#faa831] text-[#0a1628] text-center px-6 py-4 rounded-full font-bold uppercase mt-4">
              Download App
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}