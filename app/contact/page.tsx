import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Contact',
  description: "Get in Touch. We'd love to hear from you — whether you're a rider, driver, or partner.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-[#2883be] py-20 px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="max-w-3xl mx-auto animate-fade-up">
          <h1 className="text-5xl font-clash font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-blue-100">We'd love to hear from you — whether you're a rider, driver, or partner.</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <ContactForm />
      </div>

      {/* Info Cards */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-3xl mb-3">📍</div>
            <h4 className="font-clash font-bold text-[#0a1628] mb-2">Office</h4>
            <p className="text-gray-600 text-sm">195, Ikorodu Road, Palmgrove<br/>Lagos, Nigeria</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-3xl mb-3">📧</div>
            <h4 className="font-clash font-bold text-[#0a1628] mb-2">Email</h4>
            <a href="mailto:hello@cloudride.com.ng" className="text-[#2883be] text-sm hover:underline">hello@cloudride.com.ng</a>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-100">
            <div className="text-3xl mb-3">📞</div>
            <h4 className="font-clash font-bold text-[#0a1628] mb-2">Phone</h4>
            <a href="tel:+2348000000000" className="text-[#2883be] text-sm hover:underline">+234 800 000 0000</a>
          </div>
        </div>
      </div>
    </div>
  );
}