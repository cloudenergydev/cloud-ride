import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Contact',
  description: "Get in Touch. We'd love to hear from you — whether you're a rider, driver, or partner.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen pb-24">
      <section className="bg-[#07192a] py-20 px-4 sm:px-6 lg:px-8 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[.22em] text-[#faa831]">Reach us anytime</p>
            <h1 className="text-5xl font-clash font-bold tracking-tight sm:text-6xl">Let's build the next ride together.</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-blue-100">Whether you're interested in a partnership, have a question about our service, or want to join the CloudRide network, our team is ready to help.</p>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#1d844b]/10 shadow-2xl shadow-black/20 aspect-[4/3] min-h-[340px]">
            <Image src="/E Mobility Banner 1353x899.png" alt="Contact CloudRide for mobility solutions" fill className="object-cover" />
          </div>
        </div>
      </section>

      <div className="mx-auto mt-[-3rem] max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1.06fr_.94fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_35px_60px_-30px_rgba(15,23,42,0.3)]">
            <div className="mb-8 space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[.22em] text-[#2883be]">Contact form</p>
              <h2 className="text-3xl font-clash font-bold text-[#0a1628] sm:text-4xl">Send us a message</h2>
              <p className="text-slate-600">Your message goes directly to our team. We’ll respond within one business day.</p>
            </div>
            <ContactForm />
          </div>

          <aside className="space-y-8 rounded-[2rem] border border-slate-200 bg-[#07192a] p-8 text-white shadow-[0_35px_60px_-30px_rgba(15,23,42,0.3)]">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[.22em] text-[#faa831]">Need help fast?</p>
              <h2 className="text-3xl font-clash font-bold">Additional ways to reach us</h2>
              <p className="text-slate-200 leading-relaxed">Prefer another way to connect? Choose a channel below and we’ll get back to you right away.</p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl bg-[#0f2b4f]/90 p-6">
                <p className="text-3xl">📍</p>
                <h3 className="mt-4 text-xl font-semibold">Office</h3>
                <p className="mt-2 text-sm text-slate-300">195, Ikorodu Road, Palmgrove<br />Lagos, Nigeria</p>
              </div>
              <div className="rounded-3xl bg-[#0f2b4f]/90 p-6">
                <p className="text-3xl">📧</p>
                <h3 className="mt-4 text-xl font-semibold">Email</h3>
                <a href="mailto:hello@cloudride.com.ng" className="mt-2 inline-block text-sm text-[#faa831] hover:text-white">hello@cloudride.com.ng</a>
              </div>
              <div className="rounded-3xl bg-[#0f2b4f]/90 p-6">
                <p className="text-3xl">📞</p>
                <h3 className="mt-4 text-xl font-semibold">Phone</h3>
                <a href="tel:+2348000000000" className="mt-2 inline-block text-sm text-[#faa831] hover:text-white">+234 800 000 0000</a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
