import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-gray-900">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          <h1 className="text-2xl font-extrabold tracking-tight text-blue-600">
            RealEstatePro 🏠
          </h1>

          <nav className="flex gap-8 text-sm font-semibold text-gray-600">
            <Link className="hover:text-blue-600 transition" href="/properties">
              Properties
            </Link>
            <Link className="hover:text-blue-600 transition" href="/login">
              Login
            </Link>
            <Link className="hover:text-blue-600 transition" href="/register">
              Register
            </Link>
          </nav>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">

        {/* background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent_60%)]" />

        <div className="max-w-7xl mx-auto px-6 py-28 text-center relative">

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Find Your <span className="text-blue-600">Dream Home</span>
          </h2>

          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover verified properties, compare prices, and connect directly with owners across India.
            Built for speed, trust, and simplicity.
          </p>

          <div className="mt-10 flex justify-center gap-4">

            <Link
              href="/properties"
              className="px-8 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 hover:scale-105 transition"
            >
              Browse Properties
            </Link>

            <Link
              href="/register"
              className="px-8 py-3 rounded-xl border border-gray-300 bg-white font-semibold hover:shadow-md hover:scale-105 transition"
            >
              Get Started
            </Link>

          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h3 className="text-center text-3xl font-bold mb-12">
          Why choose us?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[
            {
              title: "Verified Listings",
              desc: "All properties are manually verified for authenticity",
              color: "from-blue-500 to-cyan-400"
            },
            {
              title: "Best Prices",
              desc: "No brokerage, direct owner pricing",
              color: "from-purple-500 to-pink-500"
            },
            {
              title: "Smart Search",
              desc: "Filter by budget, location, and BHK instantly",
              color: "from-green-500 to-emerald-400"
            }
          ].map((item, i) => (
            <div
              key={i}
              className="group p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition border"
            >
              <div className={`h-2 w-16 rounded-full mb-4 bg-gradient-to-r ${item.color}`} />

              <h4 className="text-xl font-bold mb-2 group-hover:text-blue-600">
                {item.title}
              </h4>

              <p className="text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white py-8 text-center text-gray-500 text-sm">
        © 2026 RealEstatePro. Built with Next.js + Tailwind CSS
      </footer>

    </div>
  );
}