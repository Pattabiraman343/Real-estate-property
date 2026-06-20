"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import PropertyCard from "@/components/PropertyCard";

export default function PropertyClient({ id }: { id: string }) {
  const [property, setProperty] = useState<any>(null);
  const [similar, setSimilar] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // INQUIRY STATE
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await api.get(`/properties/${id}`);
        setProperty(res.data.data);

        const sim = await api.get(`/properties/${id}/similar`);
        setSimilar(sim.data.data || []);
      } catch (err) {
        console.error("API ERROR:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // SEND INQUIRY
  const sendInquiry = async () => {
    if (!message.trim()) return;

    try {
      setSending(true);
      setSuccess("");

      await api.post(
        "/inquiries",
        {
          property_id: Number(id),
          message,
        },
        { withCredentials: true }
      );

      setSuccess("Inquiry sent successfully!");
      setMessage("");
    } catch (err: any) {
      console.error(err);
      setSuccess(err?.response?.data?.message || "Error sending inquiry");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;
  if (!property) return <div className="p-6">Property not found</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* PROPERTY CARD */}
      <div className="bg-white rounded-xl shadow p-6">

        <img
          src={property.image_url || "https://via.placeholder.com/800x400"}
          className="w-full h-80 object-cover rounded"
        />

        <h1 className="text-3xl font-bold mt-6">{property.title}</h1>

        <p className="text-gray-600 mt-4">{property.description}</p>

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div>City: {property.city}</div>
          <div>Type: {property.property_type}</div>
          <div>Bedrooms: {property.bedrooms}</div>
          <div>Price: ₹{property.price}</div>
        </div>

        {/* 🔥 INQUIRY SECTION */}
        <div className="mt-8 border-t pt-6">

          <h2 className="text-xl font-bold mb-3">
            💬 Send Inquiry
          </h2>

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            className="w-full border p-3 rounded mb-3"
          />

          <button
            onClick={sendInquiry}
            disabled={sending}
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            {sending ? "Sending..." : "Send Inquiry"}
          </button>

          {success && (
            <p className="mt-3 text-sm text-blue-600">
              {success}
            </p>
          )}

        </div>
      </div>

      {/* SIMILAR */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Similar Properties
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </div>

    </div>
  );
}