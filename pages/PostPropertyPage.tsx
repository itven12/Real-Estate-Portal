import React, { useState } from "react";
import { generatePropertyDescription } from "../services/geminiService";
import { CITIES, AMENITIES_LIST } from "../constants";
import { Sparkles, Upload, Loader2 } from "lucide-react";
import homeHubLogoBlue from "../images/home_hub_logo_blue.jpg";

interface Props {
  API_BASE_URL: string;
  postType: "S" | "R";
}

const PostPropertyPage: React.FC<Props> = ({ API_BASE_URL, postType }) => {
  const [formData, setFormData] = useState({
    title: "",
    type: "Apartment",
    price: "",
    city: "Chennai",
    area: "",
    bedrooms: "2",
    description: "",
    amenities: [] as string[],
    postType: postType,
  });


  React.useEffect(()=> {
    setFormData(prev => ({...prev, postType: postType}))
  } ,  [postType])

  console.log(postType);

  const [isGenerating, setIsGenerating] = useState(false);
  const [images, setImages] = useState<File[]>([]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleAmenity = (amenity: string) => {
    if (formData.amenities.includes(amenity)) {
      setFormData({
        ...formData,
        amenities: formData.amenities.filter((a) => a !== amenity),
      });
    } else {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, amenity],
      });
    }
  };

  const handleGenerateDescription = async () => {
    setIsGenerating(true);
    const features = `${formData.bedrooms} bedrooms, ${
      formData.type
    }, amenities like ${formData.amenities.join(", ")}`;

    const desc = await generatePropertyDescription(
      formData.title,
      formData.type,
      formData.city,
      features,
    );

    setFormData((prev) => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const handleSubmit = async () => {
    try {
      const fd = new FormData();

      fd.append("title", formData.title);
      fd.append("type", formData.type);
      fd.append("price", formData.price);
      fd.append("city", formData.city);
      fd.append("area", formData.area);
      fd.append("bedrooms", formData.bedrooms);
      fd.append("description", formData.description);
      fd.append("amenities", JSON.stringify(formData.amenities));
      fd.append("userType", formData.postType);
      images.forEach((img) => {
        fd.append("photos", img);
      });

      const res = await fetch(`${API_BASE_URL}/api/properties`, {
        method: "POST",
        body: fd,
      });

      const data = await res.json();

      if (data.success) {
        alert("Property Posted Successfully");

        setImages([]);

        setFormData({
          title: "",
          type: "Apartment",
          price: "",
          city: "Chennai",
          area: "",
          bedrooms: "2",
          description: "",
          amenities: [],
          postType: postType,
        });
      } else {
        alert("Failed to post property");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-md p-8 border border-slate-100">
          <img
            src={homeHubLogoBlue}
            alt="HomeHub Logo"
            className="h-11 w-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-slate-900 mb-6">
            Post a Property
          </h1>

          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Property Title
                </label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  type="text"
                  className="w-full border border-slate-300 rounded-md p-2"
                  placeholder="e.g. Spacious 3BHK in Adyar"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded-md p-2"
                >
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Plot</option>
                  <option>Commercial</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Price (₹)
                </label>
                <input
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  type="number"
                  className="w-full border border-slate-300 rounded-md p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  City
                </label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full border border-slate-300 rounded-md p-2"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Locality/Area
                </label>
                <input
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  type="text"
                  className="w-full border border-slate-300 rounded-md p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Bedrooms
                </label>
                <input
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  type="number"
                  className="w-full border border-slate-300 rounded-md p-2"
                />
              </div>
            </div>

            {/* Amenities */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Amenities
              </label>
              <div className="flex flex-wrap gap-2">
                {AMENITIES_LIST.map((am) => (
                  <button
                    key={am}
                    type="button"
                    onClick={() => toggleAmenity(am)}
                    className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                      formData.amenities.includes(am)
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {am}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Description */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-700">
                  Description
                </label>
                <button
                  type="button"
                  onClick={handleGenerateDescription}
                  disabled={isGenerating || !formData.title}
                  className="text-sm flex items-center gap-1 text-purple-600 hover:text-purple-700 font-medium disabled:opacity-50"
                >
                  {isGenerating ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Sparkles size={14} />
                  )}
                  Auto-Generate with AI
                </button>
              </div>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full border border-slate-300 rounded-md p-2 focus:ring-2 focus:ring-purple-200 focus:border-purple-400 outline-none transition-all"
                placeholder="Enter details or use AI generate..."
              ></textarea>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Upload Photos
              </label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors">
                <input
                  type="file"
                  id="image-upload"
                  className="hidden"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleImageUpload}
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <Upload size={32} className="text-slate-400 mb-2" />
                  <span className="text-blue-600 font-medium">
                    Click to upload
                  </span>
                  <span className="text-xs text-slate-400">
                    PNG, JPG up to 5MB
                  </span>
                </label>
              </div>
              {/* Preview */}
              <div className="flex gap-4 mt-4 overflow-x-auto">
                {images.map((img, idx) => (
                  // <img
                  //   key={idx}
                  //   src={img}
                  //   alt="Preview"
                  //   className="h-20 w-20 object-cover rounded-md border border-slate-200"
                  // />
                  <img
                    src={URL.createObjectURL(img)}
                    alt="Preview"
                    className="h-20 w-20 object-cover rounded-md border border-slate-200"
                  />
                ))}
              </div>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Post Property
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostPropertyPage;
