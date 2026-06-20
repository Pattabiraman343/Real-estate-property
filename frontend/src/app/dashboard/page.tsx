"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

interface Property {
  id: number;
  title: string;
  city: string;
  price: number;
  image_url: string;
}

export default function DashboardPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // ✅ FETCH
  const fetchMyProperties = async () => {
    try {
      setLoading(true);

      const res = await api.get("/properties/my");

      setProperties(res.data.data || []);
    } catch (error) {
      console.error(error);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ DELETE
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/properties/${id}`);
      fetchMyProperties();
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  // ✅ AUTH + LOAD
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    fetchMyProperties();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER (OLD STYLE) */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold">
              Dashboard 🏠
            </h1>
            <p className="text-gray-500">
              Manage your property listings
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>

          <div className="flex gap-3">
            <Link
              href="/properties"
              className="bg-gray-700 text-white px-4 py-2 rounded-lg"
            >
              Browse Properties
            </Link>

            <Link
              href="/create-property"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Add Property
            </Link>
          </div>

        </div>
      </div>

      {/* BODY */}
      <div className="max-w-7xl mx-auto p-6">

        {loading && (
          <div className="text-center py-10">
            Loading properties...
          </div>
        )}

        {!loading && properties.length === 0 && (
          <div className="bg-white rounded-xl shadow p-10 text-center">
            <h2 className="text-2xl font-bold mb-3">
              No Properties Found
            </h2>
            <p className="text-gray-500 mb-5">
              You haven't posted any property yet.
            </p>

            <Link
              href="/create-property"
              className="bg-blue-600 text-white px-5 py-3 rounded-lg"
            >
              Create Your First Property
            </Link>
          </div>
        )}

        {!loading && properties.length > 0 && (
          <>
            <div className="mb-6">
              <h2 className="text-xl font-semibold">
                Total Properties: {properties.length}
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {properties.map((property) => (
                <div
                  key={property.id}
                  className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
                >

                  <img
                    src={
                      property.image_url ||
                      "https://via.placeholder.com/600x400"
                    }
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-5">

                    <h3 className="text-xl font-bold mb-2">
                      {property.title}
                    </h3>

                    <p className="text-gray-500">
                      📍 {property.city}
                    </p>

                    <p className="text-green-600 text-lg font-bold mt-2">
                      ₹{property.price}
                    </p>

                    <div className="flex gap-2 mt-5">

                      <Link
                        href={`/properties/${property.id}`}
                        className="bg-green-600 text-white px-3 py-2 rounded"
                      >
                        View
                      </Link>

                      <Link
                        href={`/edit-property/${property.id}`}
                        className="bg-yellow-500 text-white px-3 py-2 rounded"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(property.id)}
                        className="bg-red-500 text-white px-3 py-2 rounded"
                      >
                        Delete
                      </button>

                      <Link
                        href={`/inquiries/${property.id}`}
                        className="bg-purple-600 text-white px-3 py-2 rounded"
                      >
                        Inquiries
                      </Link>

                    </div>

                  </div>

                </div>
              ))}

            </div>
          </>
        )}

      </div>
    </div>
  );
}