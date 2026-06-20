"use client";

import { useEffect, useState } from "react";
import { useParams,useRouter } from "next/navigation";
import { api } from "@/lib/api";
export default function InquiriesPage() {
  const params = useParams();
  const propertyId = params.propertyId;
  const router = useRouter();
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem("token");
  
    if (!token) {
      router.push("/login");
    }
  }, []);
  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const res = await api.get(
          `/inquiries/${propertyId}`
        );

        setInquiries(res.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      fetchInquiries();
    }
  }, [propertyId]);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }
 
  return (
    <div className="min-h-screen p-6 bg-gray-100">

      <h1 className="text-3xl font-bold mb-6">
        Property Inquiries 📩
      </h1>

      {inquiries.length === 0 ? (
        <p>No inquiries found</p>
      ) : (
        <div className="space-y-4">

          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className="bg-white p-4 rounded shadow"
            >
              <h2 className="font-bold">
                {inq.name}
              </h2>

              <p className="text-gray-600">
                {inq.email}
              </p>

              <p className="mt-2">
                {inq.message}
              </p>

              <p className="text-sm text-gray-400 mt-2">
                {new Date(
                  inq.created_at
                ).toLocaleString()}
              </p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}