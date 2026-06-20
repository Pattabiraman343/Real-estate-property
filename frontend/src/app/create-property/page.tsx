"use client";

import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";

export default function CreatePropertyPage() {
  const router = useRouter();
  const [image, setImage] = useState<File | null>(null);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setImage(e.target.files[0]);
    }
  };
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    city: "",
    property_type: "",
    bedrooms: "",
    image_url: "",
  });

  // ✅ AUTH CHECK
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }
  }, []);

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
  
    const formData = new FormData();
  
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("city", form.city);
    formData.append("property_type", form.property_type);
    formData.append("bedrooms", form.bedrooms);
  
    if (image) {
      formData.append("image", image);
    }
  
    await api.post("/properties", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  
    alert("Property created");
    router.push("/dashboard");
  };
  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER (SAME AS DASHBOARD STYLE) */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold">
              Add Property 🏠
            </h1>
            <p className="text-gray-500">
              Create a new property listing
            </p>
          </div>

          <button
            onClick={() => router.push("/dashboard")}
            className="bg-gray-700 text-white px-4 py-2 rounded"
          >
            Back to Dashboard
          </button>

        </div>
      </div>

      {/* BODY */}
      <div className="max-w-3xl mx-auto p-6">

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow p-6 space-y-4"
        >

          <div>
            <label className="font-semibold">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              placeholder="Enter property title"
            />
          </div>

          <div>
            <label className="font-semibold">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              placeholder="Enter description"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-semibold">Price</label>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                className="w-full border p-3 rounded mt-1"
              />
            </div>

            <div>
              <label className="font-semibold">City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                className="w-full border p-3 rounded mt-1"
              />
            </div>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="font-semibold">Property Type</label>
              <input
                name="property_type"
                value={form.property_type}
                onChange={handleChange}
                className="w-full border p-3 rounded mt-1"
              />
            </div>

            <div>
              <label className="font-semibold">Bedrooms</label>
              <input
                name="bedrooms"
                type="number"
                value={form.bedrooms}
                onChange={handleChange}
                className="w-full border p-3 rounded mt-1"
              />
            </div>

          </div>

          <div>
            <label className="font-semibold">Image URL</label>
            <input type="file" onChange={handleFileChange} />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Create Property
          </button>

        </form>

      </div>

    </div>
  );
}