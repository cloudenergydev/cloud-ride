"use client";
import { useState, useEffect } from "react";
import { QRCodeSVG } from 'qrcode.react';

export default function AppDownloadCTA() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section id="download" className="w-full bg-[#2883be] py-24 border-y-2 border-[#0a1628]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-5xl md:text-7xl font-clash font-bold mb-6 uppercase leading-none">Download the app</h2>
        <p className="text-xl md:text-2xl font-medium mb-16 max-w-2xl mx-auto text-blue-100">
          Scan the QR codes below to access CloudRide. Available for iOS and Android.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
          
          <div className="flex flex-col items-center">
            <div className="bg-white p-6 border-4 border-[#0a1628] shadow-[8px_8px_0px_#faa831] mb-6 min-w-[216px] min-h-[216px] flex items-center justify-center hover:-translate-y-2 hover:shadow-[12px_12px_0px_#faa831] transition-all">
              {isMounted ? (
                <QRCodeSVG value="https://cloudride.ng/app/passenger" size={180} bgColor={"#ffffff"} fgColor={"#0a1628"} level={"H"} />
              ) : (
                <div className="w-[180px] h-[180px] bg-gray-100"></div>
              )}
            </div>
            <h3 className="font-clash font-bold text-2xl uppercase">Passenger</h3>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-white p-6 border-4 border-[#0a1628] shadow-[8px_8px_0px_#faa831] mb-6 min-w-[216px] min-h-[216px] flex items-center justify-center hover:-translate-y-2 hover:shadow-[12px_12px_0px_#faa831] transition-all">
              {isMounted ? (
                <QRCodeSVG value="https://cloudride.ng/app/driver" size={180} bgColor={"#ffffff"} fgColor={"#0a1628"} level={"H"} />
              ) : (
                <div className="w-[180px] h-[180px] bg-gray-100"></div>
              )}
            </div>
            <h3 className="font-clash font-bold text-2xl uppercase">Driver</h3>
          </div>

        </div>
      </div>
    </section>
  );
}