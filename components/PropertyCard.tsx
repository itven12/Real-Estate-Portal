import React from "react";
import { Property, ListingStatus } from "../types";
import { MapPin, Bed, Bath, Square, Heart } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  property: Property;
  API_BASE_URL: string;
}

const PropertyCard: React.FC<Props> = ({ property  , API_BASE_URL}) => {
  if (!property) return null;

  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const {
    id,
    title = "Untitled Property",
    price,
    area = "Unknown area",
    city = "Unknown city",
    bedrooms = 0,
    amenities = [],
    type = "Property",
  } = property as any;

  const imageSrc = "/placeholder-property.jpg"; // until backend sends images

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
      <img src={`${API_BASE_URL}${property.images[0]}`} />

        <div className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow cursor-pointer hover:bg-red-50 hover:text-red-500">
          <Heart size={18} />
        </div>

        <div className="absolute top-2 left-2">
          <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-800">
            Available
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-slate-900 line-clamp-1">
          {title}
        </h3>

        <p className="text-2xl font-bold text-blue-600 mb-2">
          {formatter.format(Number(price))}
        </p>

        <div className="flex items-center text-slate-500 text-sm mb-4">
          <MapPin size={14} className="mr-1" />
          {area}, {city}
        </div>

        <div className="flex justify-between border-t border-slate-100 pt-4 text-sm text-slate-600">
          <div className="flex items-center gap-1">
            <Bed size={16} />
            <span>{bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Square size={16} />
            <span>{type}</span>
          </div>
        </div>

        <Link
          to={`/property/${id}`}
          className="mt-4 block w-full text-center py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-medium transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;

// const PropertyCard: React.FC<Props> = ({ property }) => {
//   const formatter = new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   });
//   console.log("Property Card: "  , property)
//   if (!property) {
//     return null; // or a skeleton / fallback UI
//   }

//   return (
//     <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 overflow-hidden group">
//       <div className="relative h-48 overflow-hidden">
//         <img
//           src={property.images[0]}
//           alt={property.title}
//           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
//         />
//         <div className="absolute top-2 right-2 bg-white p-1.5 rounded-full shadow cursor-pointer hover:bg-red-50 hover:text-red-500">
//           <Heart size={18} />
//         </div>
//         <div className="absolute top-2 left-2">
//           <span
//             className={`px-2 py-1 rounded text-xs font-semibold ${
//               property.status === ListingStatus.AVAILABLE
//                 ? "bg-green-100 text-green-800"
//                 : "bg-red-100 text-red-800"
//             }`}
//           >
//             {property.status}
//           </span>
//         </div>
//       </div>
//       <div className="p-4">
//         <div className="flex justify-between items-start mb-2">
//           <h3 className="text-lg font-bold text-slate-900 line-clamp-1">
//             {property.title}
//           </h3>
//         </div>
//         <p className="text-2xl font-bold text-blue-600 mb-2">
//           {formatter.format(property.price)}
//         </p>

//         <div className="flex items-center text-slate-500 text-sm mb-4">
//           <MapPin size={14} className="mr-1" />
//           {property.location.area}, {property.location.city}
//         </div>

//         <div className="flex justify-between border-t border-slate-100 pt-4 text-sm text-slate-600">
//           <div className="flex items-center gap-1">
//             <Bed size={16} />
//             <span>{property.features.bedrooms} Beds</span>
//           </div>
//           <div className="flex items-center gap-1">
//             <Bath size={16} />
//             <span>{property.features.bathrooms} Baths</span>
//           </div>
//           <div className="flex items-center gap-1">
//             <Square size={16} />
//             <span>{property.features.areaSqFt} sqft</span>
//           </div>
//         </div>

//         <Link
//           to={`/property/${property.id}`}
//           className="mt-4 block w-full text-center py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-medium transition-colors"
//         >
//           View Details
//         </Link>
//       </div>
//     </div>
//   );
// };
