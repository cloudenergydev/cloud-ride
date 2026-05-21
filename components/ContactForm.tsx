"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // Replace YOUR_FORM_ID with the actual Formspree ID later
      const response = await fetch("https://formspree.io/f/mzdwrrgg", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-200 p-8 rounded-2xl text-center animate-fade-up shadow-sm">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-2xl font-clash font-bold text-[#1d844b] mb-2">Message Sent!</h3>
        <p className="text-gray-600">Thanks! We'll get back to you within 24 hours.</p>
        <button 
          onClick={() => setStatus("idle")}
          className="mt-6 text-[#2883be] font-medium hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input required type="text" name="name" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2883be] focus:border-transparent outline-none transition" placeholder="John Doe" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <input required type="email" name="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2883be] focus:border-transparent outline-none transition" placeholder="john@example.com" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <input required type="tel" name="phone" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2883be] focus:border-transparent outline-none transition" placeholder="+234 800 000 0000" />
        </div>
        <div>
          <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">I am a...</label>
          <select required name="role" id="role" defaultValue="" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2883be] focus:border-transparent outline-none transition bg-white">
            <option value="" disabled>Select an option</option>
            <option value="Passenger">Passenger</option>
            <option value="Driver">Driver</option>
            <option value="Corporate">Corporate / Business</option>
            <option value="Media">Press / Media</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
        <input required type="text" name="subject" id="subject" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2883be] focus:border-transparent outline-none transition" placeholder="How can we help?" />
      </div>

      <div className="mb-8">
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
        <textarea required name="message" id="message" rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2883be] focus:border-transparent outline-none transition resize-none" placeholder="Type your message here..."></textarea>
      </div>

      {status === "error" && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm">
          Something went wrong. Please try again.
        </div>
      )}

      <button 
        type="submit" 
        disabled={status === "submitting"}
        className="w-full bg-[#faa831] text-[#0a1628] font-bold text-lg py-4 rounded-xl hover:bg-yellow-400 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}