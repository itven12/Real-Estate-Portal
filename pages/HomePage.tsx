import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { SAMPLE_PROPERTIES, CITIES } from '../constants';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    navigate(`/search?city=${city}&q=${searchQuery}`);
  };

  const featuredProperties = SAMPLE_PROPERTIES.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative bg-blue-900 h-[500px]">
        <img 
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
            alt="Hero Background" 
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                Find Your Perfect Home in <span className="text-blue-400">Tamil Nadu</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl">
                The most trusted real estate portal for buying, selling, and renting properties across Chennai, Coimbatore, and Madurai.
            </p>

            <div className="w-full max-w-4xl bg-white rounded-lg shadow-xl p-4 md:p-6 flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1 text-left">City</label>
                    <select 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full border-b-2 border-slate-200 py-2 text-slate-900 font-medium focus:outline-none focus:border-blue-600 bg-transparent"
                    >
                        <option value="">All Cities</option>
                        {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div className="flex-[2]">
                    <label className="block text-xs font-semibold text-slate-500 uppercase mb-1 text-left">Search Locality / Landmark</label>
                    <input 
                        type="text" 
                        placeholder="e.g. Adyar, Gandhipuram"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full border-b-2 border-slate-200 py-2 text-slate-900 font-medium focus:outline-none focus:border-blue-600 bg-transparent"
                    />
                </div>
                <div className="flex items-end">
                    <button 
                        onClick={handleSearch}
                        className="w-full md:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <Search size={20} />
                        Search
                    </button>
                </div>
            </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Featured Properties</h2>
            <button onClick={() => navigate('/search')} className="text-blue-600 font-semibold hover:underline">View All</button>
        </div>
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map(prop => (
                <PropertyCard key={prop.id} property={prop} />
            ))}
        </div> */}
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-6">
                    <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
                    <div className="text-slate-600">Properties Listed</div>
                </div>
                <div className="p-6">
                    <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
                    <div className="text-slate-600">Cities Covered</div>
                </div>
                <div className="p-6">
                    <div className="text-4xl font-bold text-blue-600 mb-2">1M+</div>
                    <div className="text-slate-600">Happy Users</div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;