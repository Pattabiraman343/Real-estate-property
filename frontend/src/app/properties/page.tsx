"use client";

import { useEffect, useState } from "react";
import PropertyCard from "@/components/PropertyCard";
import { useProperties } from "@/hooks/useProperties";

export default function PropertiesPage() {
  const { properties, loading, fetchProperties } = useProperties();

  // FILTER STATE
  const [search, setSearch] = useState("");
  const [types, setTypes] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [city, setCity] = useState("");
  const [status, setStatus] = useState("all");

  // REALTIME FILTER (DEBOUNCE)
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProperties({
        search,
        property_type: types.join(","),
        minPrice,
        maxPrice,
        city,
        status,
        page: 1,
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [search, types, minPrice, maxPrice, city, status]);

  // TYPE TOGGLE
  const toggleType = (type: string) => {
    setTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  // RESET FILTERS
  const resetFilters = () => {
    setSearch("");
    setTypes([]);
    setMinPrice("");
    setMaxPrice("");
    setCity("");
    setStatus("all");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* LEFT FILTER SIDEBAR */}
      <aside className="w-80 bg-white p-5 border-r h-screen overflow-y-auto">

        {/* SEARCH */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search property..."
          className="w-full border p-2 rounded mb-5"
        />

        {/* CITY */}
        <h3 className="font-bold mb-2">City</h3>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="">All Cities</option>
          <option value="Chennai">Chennai</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Madurai">Madurai</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Hyderabad">Hyderabad</option>
        </select>

        {/* TYPE */}
        <h3 className="font-bold mb-2">Type</h3>
        {["apartment", "penthouse", "resort", "townhouse", "villa"].map((t) => (
          <label key={t} className="flex gap-2 mb-1 capitalize">
            <input
              type="checkbox"
              checked={types.includes(t)}
              onChange={() => toggleType(t)}
            />
            {t}
          </label>
        ))}

        {/* PRICE */}
        <h3 className="font-bold mt-4 mb-2">Price</h3>
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="w-full border p-2 rounded mb-2"
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="w-full border p-2 rounded"
        />

        {/* STATUS */}
        <h3 className="font-bold mt-4 mb-2">Status</h3>
        {["all", "rent", "sale", "sold"].map((s) => (
          <label key={s} className="flex gap-2 mb-1 capitalize">
            <input
              type="radio"
              checked={status === s}
              onChange={() => setStatus(s)}
            />
            {s}
          </label>
        ))}

        {/* RESET */}
        <button
          onClick={resetFilters}
          className="mt-5 w-full bg-yellow-400 p-2 rounded font-bold"
        >
          Reset Filters
        </button>
      </aside>

      {/* MIDDLE CONTENT */}
      <main className="flex-1 p-6 overflow-y-auto">

        {loading && <p>Loading...</p>}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>

      </main>

      {/* RIGHT SIDEBAR (ADS / INFO) */}
      <aside className="w-80 bg-white p-5 border-l h-screen overflow-y-auto hidden lg:block">

        {/* AD BOX */}
        <div className="mb-6 p-4 bg-yellow-100 rounded-xl">
          <h2 className="font-bold text-lg mb-2">🔥 Featured Deal</h2>
          <p className="text-sm text-gray-700">
            Get up to 20% discount on premium villas in Chennai this month!
          </p>
          <button className="mt-3 w-full bg-black text-white p-2 rounded">
            Explore Offers
          </button>
        </div>

        {/* INSIGHTS */}
        <div className="mb-6">
          <h3 className="font-bold mb-2">📊 Market Insights</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>🏠 Chennai prices rising steadily</li>
            <li>📉 Rental demand stable in Coimbatore</li>
            <li>🏗️ New luxury projects in Bangalore</li>
          </ul>
        </div>

        {/* TIPS */}
        <div className="mb-6">
          <h3 className="font-bold mb-2">💡 Buying Tips</h3>
          <p className="text-sm text-gray-600">
            Always verify legal documents, builder history, and location
            connectivity before booking.
          </p>
        </div>

        {/* EXTRA PROMO */}
        <div className="p-4 bg-blue-50 rounded-xl">
          <h3 className="font-bold mb-2">🏡 List Your Property</h3>
          <p className="text-sm text-gray-600">
            Sell or rent your property faster with our premium listing service.
          </p>
          <button className="mt-3 w-full bg-blue-600 text-white p-2 rounded">
            Get Started
          </button>
        </div>

      </aside>

    </div>
  );
}