import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  city: string;
  property_type: string;
  bedrooms: number;
  image_url: string;
}

export function useProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const limit = 12;

  const fetchProperties = async (filters: any = {}) => {
    try {
      setLoading(true);

      const res = await api.get("/properties/search", {
        params: {
          page: filters.page || page,
          limit,
          city: filters.city || "",
          minPrice: filters.minPrice || "",
          maxPrice: filters.maxPrice || "",
          bedrooms: filters.bedrooms || "",
          property_type: filters.property_type || "",
          sort: filters.sort || "",
        },
      });

      const data =
        res.data.data ||
        res.data.properties ||
        res.data ||
        [];

      setProperties(Array.isArray(data) ? data : []);
      setPage(filters.page || page);
    } catch (err) {
      console.error("Fetch error:", err);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties({ page: 1 });
  }, []);

  return {
    properties,
    loading,
    page,
    setPage,
    fetchProperties,
  };
}