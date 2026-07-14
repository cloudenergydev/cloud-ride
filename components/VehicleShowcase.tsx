import Image from "next/image";

const fleet = [
  { type: "Car rides", title: "Room for your day", desc: "Comfortable rides for everyday errands, meetings, and group trips.", image: "/box绿色右视图.png", className: "object-contain p-5" },
  { type: "Bike rides", title: "Make traffic wait", desc: "Quick, affordable motorcycle rides for a more direct journey.", image: "/CE Bikes CeP 3.7- no name.png", className: "object-contain p-4" },
  { type: "Local rides", title: "Around the corner", desc: "Flexible, friendly transport for short neighbourhood trips.", image: "/E Mobility Banner 1353x899.png", className: "object-cover" },
];

export default function VehicleShowcase() {
  return (
    <section className="bg-[#f4f6f9] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-[.18em] text-[#2883be]">Choose your ride</p>
            <h2 className="mt-3 font-clash text-4xl font-bold tracking-tight text-[#0a1628] sm:text-5xl">A better way to move.</h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-slate-600">Whether the road ahead is long or just around the corner, CloudRide helps you get there with ease.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {fleet.map((vehicle) => (
            <article key={vehicle.type} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-60 overflow-hidden bg-gradient-to-br from-[#edf6fa] to-[#d8edf7]">
                <Image src={vehicle.image} alt={vehicle.type} fill sizes="(max-width: 768px) 100vw, 33vw" className={`${vehicle.className} transition duration-500 group-hover:scale-105`} />
              </div>
              <div className="p-7 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#2883be]">{vehicle.type}</p>
                <h3 className="mt-3 font-clash text-2xl font-bold text-[#0a1628]">{vehicle.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{vehicle.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
