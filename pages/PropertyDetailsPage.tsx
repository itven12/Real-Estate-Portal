import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { SAMPLE_PROPERTIES } from '../constants';
import { MapPin, Bed, Bath, Square, User, Phone, Mail, Share2, Heart } from 'lucide-react';

const PropertyDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const property = SAMPLE_PROPERTIES.find(p => p.id === id);
  const [inquirySent, setInquirySent] = useState(false);

  if (!property) {
    return <div className="p-8 text-center text-xl">Property not found</div>;
  }

  const handleInquiry = (e: React.FormEvent) => {
      e.preventDefault();
      setInquirySent(true);
  };

  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{property.title}</h1>
                    <div className="flex items-center text-slate-600">
                        <MapPin size={18} className="mr-1 text-blue-600" />
                        {property.location.area}, {property.location.city} - {property.location.pincode}
                    </div>
                </div>
                <div className="flex flex-col items-end">
                    <div className="text-3xl font-bold text-blue-600">{formatter.format(property.price)}</div>
                    <div className="text-sm text-slate-500">₹ {(property.price / property.features.areaSqFt).toFixed(0)} / sq.ft</div>
                </div>
            </div>
            
            <div className="flex gap-3 mt-6">
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-700 font-medium">
                    <Share2 size={18} /> Share
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-700 font-medium">
                    <Heart size={18} /> Save
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-6">
                
                {/* Image Gallery (Simplified) */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden h-[400px]">
                    <img src={property.images[0]} alt="Property" className="w-full h-full object-cover" />
                </div>

                {/* Overview */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <h2 className="text-xl font-bold text-slate-900 mb-4">Overview</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="flex flex-col">
                            <span className="text-slate-500 text-sm">Bedrooms</span>
                            <div className="flex items-center gap-2 font-semibold text-slate-900 mt-1">
                                <Bed size={20} className="text-blue-500" /> {property.features.bedrooms}
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-slate-500 text-sm">Bathrooms</span>
                            <div className="flex items-center gap-2 font-semibold text-slate-900 mt-1">
                                <Bath size={20} className="text-blue-500" /> {property.features.bathrooms}
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-slate-500 text-sm">Area</span>
                            <div className="flex items-center gap-2 font-semibold text-slate-900 mt-1">
                                <Square size={20} className="text-blue-500" /> {property.features.areaSqFt} sqft
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-slate-500 text-sm">Type</span>
                            <div className="font-semibold text-slate-900 mt-1">{property.features.type}</div>
                        </div>
                    </div>
                </div>

                {/* Description */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <h2 className="text-xl font-bold text-slate-900 mb-4">Description</h2>
                    <p className="text-slate-700 leading-relaxed">
                        {property.description}
                    </p>
                </div>

                {/* Amenities */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                    <h2 className="text-xl font-bold text-slate-900 mb-4">Amenities</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {property.amenities.map(am => (
                            <div key={am} className="flex items-center gap-2 text-slate-700">
                                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                {am}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Sidebar - Contact */}
            <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sticky top-24">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Contact {property.postedBy.type}</h3>
                    
                    <div className="flex items-center gap-4 mb-6 p-4 bg-slate-50 rounded-lg">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                            {property.postedBy.name.charAt(0)}
                        </div>
                        <div>
                            <div className="font-bold text-slate-900">{property.postedBy.name}</div>
                            <div className="text-sm text-slate-500">{property.postedBy.type}</div>
                        </div>
                    </div>

                    {!inquirySent ? (
                        <form onSubmit={handleInquiry} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                <input required type="text" className="w-full border border-slate-300 rounded-md p-2" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input required type="email" className="w-full border border-slate-300 rounded-md p-2" placeholder="Your Email" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                                <input required type="tel" className="w-full border border-slate-300 rounded-md p-2" placeholder="Your Phone" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                <textarea className="w-full border border-slate-300 rounded-md p-2" rows={3} defaultValue={`I am interested in ${property.title}. Please contact me.`}></textarea>
                            </div>
                            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                                Send Enquiry
                            </button>
                        </form>
                    ) : (
                        <div className="text-center py-8 bg-green-50 rounded-lg border border-green-100">
                            <div className="text-green-600 font-bold mb-2">Enquiry Sent!</div>
                            <p className="text-sm text-green-700">The seller will contact you shortly.</p>
                        </div>
                    )}

                    <div className="mt-6 pt-6 border-t border-slate-100 text-center">
                        <p className="text-sm text-slate-500 mb-2">Or call directly</p>
                        <a href={`tel:${property.postedBy.contact}`} className="flex items-center justify-center gap-2 text-slate-800 font-bold text-lg hover:text-blue-600">
                            <Phone size={20} /> {property.postedBy.contact}
                        </a>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsPage;