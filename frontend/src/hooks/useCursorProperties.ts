import { useState } from "react";
import { api } from "@/lib/api";

export function useCursorProperties() {
  const [properties, setProperties] = useState<any[]>([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchMore = async () => {
    try {
      setLoading(true);

      const res = await api.get("/properties/cursor", {
        params: {
          cursor,
          limit: 12,
        },
      });

      const data = res.data.data || res.data || [];

      setProperties((prev) => [...prev, ...data]);

      // assume backend sends nextCursor
      setCursor(res.data.nextCursor || null);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    properties,
    fetchMore,
    loading,
    hasMore: !!cursor,
  };
}