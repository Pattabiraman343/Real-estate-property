"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function EditPropertyPage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    city: "",
    property_type: "",
    bedrooms: "",
    image_url: "",
  });

  // ✅ AUTH CHECK (MUST BE FIRST)
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }
  }, [router]);

  // ✅ FETCH PROPERTY (SAFE ID CHECK)
  useEffect(() => {
    if (!id) return;

    const fetchProperty = async () => {
      try {
        setLoading(true);

        const res = await api.get(`/properties/${id}`);
        const property = res.data.data;

        setForm({
          title: property?.title || "",
          description: property?.description || "",
          price: String(property?.price || ""),
          city: property?.city || "",
          property_type: property?.property_type || "",
          bedrooms: String(property?.bedrooms || ""),
          image_url: property?.image_url || "",
        });
      } catch (error) {
        console.error("FETCH ERROR:", error);
        alert("Failed to load property");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  // ✅ HANDLE INPUT
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ✅ UPDATE PROPERTY
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await api.put(`/properties/${id}`, {
        title: form.title,
        description: form.description,
        price: Number(form.price),
        city: form.city,
        property_type: form.property_type,
        bedrooms: Number(form.bedrooms),
        image_url: form.image_url,
      });

      alert("Property updated successfully");
      router.push("/dashboard");
    } catch (error) {
      console.error("UPDATE ERROR:", error);
      alert("Update failed");
    }
  };

  // ✅ LOADING UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow w-full max-w-2xl"
      >

        <h1 className="text-3xl font-bold mb-6">
          Edit Property ✏️
        </h1>

        <div className="space-y-4">

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className="border p-3 w-full rounded"
            placeholder="Title"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="border p-3 w-full rounded"
            placeholder="Description"
          />

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="border p-3 w-full rounded"
            placeholder="Price"
          />

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            className="border p-3 w-full rounded"
            placeholder="City"
          />

          <input
            name="property_type"
            value={form.property_type}
            onChange={handleChange}
            className="border p-3 w-full rounded"
            placeholder="Property Type"
          />

          <input
            type="number"
            name="bedrooms"
            value={form.bedrooms}
            onChange={handleChange}
            className="border p-3 w-full rounded"
            placeholder="Bedrooms"
          />

          <input
            name="image_url"
            value={form.image_url}
            onChange={handleChange}
            className="border p-3 w-full rounded"
            placeholder="Image URL"
          />

          <button
            type="submit"
            className="bg-yellow-500 text-white px-6 py-3 rounded w-full"
          >
            Update Property
          </button>

        </div>

      </form>

    </div>
  );
}