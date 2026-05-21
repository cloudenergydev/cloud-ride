import Hero from "@/components/Hero";
import VehicleShowcase from "@/components/VehicleShowcase";
import AppDownloadCTA from "@/components/AppDownloadCTA";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Explore Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-clash font-bold text-[#2883be] mb-6">Everything you need to move</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              CloudRide connects passengers and drivers across Nigeria with reliable, tech-powered mobility. Whether you're heading to work, the market, or across town — we've got a ride for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🚗</div>
              <h3 className="text-xl font-clash font-bold text-[#0a1628] mb-2">Car Rides</h3>
              <p className="text-gray-600">Comfortable saloon and SUV rides for individuals and groups.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🏍️</div>
              <h3 className="text-xl font-clash font-bold text-[#0a1628] mb-2">Bike Rides</h3>
              <p className="text-gray-600">Beat traffic fast with quick, affordable motorcycle rides.</p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🛺</div>
              <h3 className="text-xl font-clash font-bold text-[#0a1628] mb-2">Tricycle Rides</h3>
              <p className="text-gray-600">Affordable keke rides perfect for short, local trips.</p>
            </div>
          </div>
        </div>
      </section>

      <VehicleShowcase />

      {/* Why CloudRide Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="h-[600px] bg-gray-100 rounded-3xl overflow-hidden relative border border-gray-200">
              <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-400">
                <span className="text-6xl mb-4">📱</span>
                <p className="font-clash font-medium">City Background Photo</p>
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-clash font-bold text-[#0a1628] mb-10">Why ride with us?</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">✅</div>
                  <div>
                    <h3 className="text-xl font-clash font-bold text-[#0a1628] mb-1">Instant Matching</h3>
                    <p className="text-gray-600">Get matched with a nearby driver in under 60 seconds.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">✅</div>
                  <div>
                    <h3 className="text-xl font-clash font-bold text-[#0a1628] mb-1">Upfront Pricing</h3>
                    <p className="text-gray-600">No surge surprises. See your fare before you book.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">✅</div>
                  <div>
                    <h3 className="text-xl font-clash font-bold text-[#0a1628] mb-1">Safety First</h3>
                    <p className="text-gray-600">All drivers are verified, rated, and insured.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">✅</div>
                  <div>
                    <h3 className="text-xl font-clash font-bold text-[#0a1628] mb-1">24/7 Support</h3>
                    <p className="text-gray-600">Help is always one tap away in the app.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AppDownloadCTA />
    </>
  );
}