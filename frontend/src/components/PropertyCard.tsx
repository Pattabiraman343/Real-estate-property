import { useRouter } from "next/navigation";

export default function PropertyCard({ property }: any) {
  const router = useRouter();

  const openProperty = () => {
    router.push(`/properties/${property.id}`);
  };

  const openInquiry = (e: any) => {
    e.stopPropagation(); // 🔥 prevents card click navigation
    router.push(`/properties/${property.id}?inquiry=true`);
  };

  return (
    <div
      onClick={openProperty}
      className="bg-white border rounded-xl overflow-hidden shadow hover:shadow-lg cursor-pointer transition"
    >

      <img
        src={
          property.image_url?.trim()
            ? property.image_url
            : "https://via.placeholder.com/400x250?text=No+Image"
        }
        alt={property.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="font-bold text-lg">{property.title}</h2>

        <p className="text-gray-500 text-sm">
          {property.city}
        </p>

        <div className="flex justify-between mt-3">
          <p className="text-green-600 font-bold">
            ₹{property.price}
          </p>

          <p className="text-sm text-gray-600">
            {property.bedrooms} BHK
          </p>
        </div>

        {/* 🔥 INQUIRY BUTTON */}
        <button
          onClick={openInquiry}
          className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          view
        </button>
      </div>
    </div>
  );
}