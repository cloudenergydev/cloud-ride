export default function VehicleShowcase() {
  const fleet = [
    { type: "Car", title: "Comfort & Style", desc: "Saloon and SUV rides for individuals and groups.", emoji: "🚗" },
    { type: "Bike", title: "Beat the Traffic", desc: "Quick, affordable motorcycle rides for solo travelers.", emoji: "🏍️" },
    { type: "Tricycle", title: "Local & Easy", desc: "Affordable keke rides perfect for short, neighborhood trips.", emoji: "🛺" }
  ];

  return (
    <section className="py-24 bg-[#f4f6f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <span className="text-[#faa831] font-bold tracking-widest text-sm uppercase">Our Fleet</span>
          <h2 className="text-4xl font-clash font-bold text-[#0a1628] mt-2">Built for every journey</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fleet.map((vehicle, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group border border-gray-100"
            >
              <div className="h-48 bg-gray-200 w-full flex items-center justify-center text-6xl group-hover:bg-blue-50 transition-colors">
                {vehicle.emoji}
              </div>
              <div className="p-8">
                <span className="inline-block px-3 py-1 bg-blue-50 text-[#2883be] text-sm font-bold rounded-full mb-3">
                  {vehicle.type}
                </span>
                <h3 className="text-2xl font-clash font-semibold text-[#0a1628] mb-2">{vehicle.title}</h3>
                <p className="text-gray-600 leading-relaxed">{vehicle.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}