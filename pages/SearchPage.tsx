import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { CITIES } from "../constants";
import { PropertyType } from "../types";
import { Filter } from "lucide-react";

interface Props {
  API_BASE_URL: string;
}

const SearchPage: React.FC<Props> = ({ API_BASE_URL }) => {
  const [searchParams] = useSearchParams();
  const initialCity = searchParams.get("city") || "";
  const initialQuery = searchParams.get("q") || "";

  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [city, setCity] = useState(initialCity);
  const [query, setQuery] = useState(initialQuery);
  const [propertyType, setPropertyType] = useState<PropertyType | "">("");
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [bedrooms, setBedrooms] = useState<number | "">("");

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/properties`);

        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }

        const result = await res.json(); // { success, data }
        setProperties(result.data);
      } catch (err) {
        console.error("Failed to fetch properties", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [API_BASE_URL]);

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchCity = city ? p.city === city : true;
      const matchType = propertyType ? p.type === propertyType : true;
      const matchPrice = maxPrice > 0 ? Number(p.price) <= maxPrice : true;
      const matchBedrooms = bedrooms ? p.bedrooms >= bedrooms : true;
      const matchQuery = query
        ? p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.area.toLowerCase().includes(query.toLowerCase())
        : true;

      return (
        matchCity &&
        matchType &&
        matchPrice &&
        matchBedrooms &&
        matchQuery
      );
    });
  }, [properties, city, propertyType, maxPrice, bedrooms, query]);

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-slate-900 font-bold text-lg">
                <Filter size={20} />
                Filters
              </div>

              <div className="space-y-6">
                {/* Your entire filter UI unchanged */}
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <input
                type="text"
                placeholder="Search by locality, project name..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full p-4 rounded-xl border border-slate-200 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="mb-4 text-slate-600">
              Showing <strong>{filteredProperties.length}</strong> properties
            </div>

            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} API_BASE_URL = {API_BASE_URL}/>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-xl border border-slate-100">
                <p className="text-slate-500 text-lg">
                  No properties match your criteria.
                </p>
                <button
                  onClick={() => {
                    setCity("");
                    setQuery("");
                    setPropertyType("");
                    setMaxPrice(0);
                    setBedrooms("");
                  }}
                  className="mt-4 text-blue-600 font-medium hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default SearchPage;