import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, Phone, Mail, Grid3x3, Droplet, Maximize2, DollarSign, Calendar } from 'lucide-react';
import { useProperty } from '../../contexts/PropertyContext';

export const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getPropertyById } = useProperty();
  const property = id ? getPropertyById(id) : undefined;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">Property not found</p>
          <Link to="/properties" className="text-blue-600 hover:text-blue-700 font-semibold">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold mb-6"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-3 gap-8 p-6">
            <div className="md:col-span-2">
              <div className="relative bg-gray-300 rounded-lg overflow-hidden h-96 mb-4">
                {property.images.length > 0 ? (
                  <>
                    <img
                      src={property.images[currentImageIndex]}
                      alt="Property"
                      className="w-full h-full object-cover"
                    />
                    {property.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 p-2 rounded-full transition-colors"
                        >
                          <ChevronLeft className="w-6 h-6 text-gray-800" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 p-2 rounded-full transition-colors"
                        >
                          <ChevronRight className="w-6 h-6 text-gray-800" />
                        </button>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded-full text-sm">
                          {currentImageIndex + 1} / {property.images.length}
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
                    <Grid3x3 className="w-12 h-12 text-gray-500" />
                  </div>
                )}
              </div>

              {property.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {property.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative h-20 rounded-lg overflow-hidden transition-all ${
                        idx === currentImageIndex ? 'ring-2 ring-blue-600' : 'ring-1 ring-gray-300'
                      }`}
                    >
                      <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                <div className="flex items-center gap-2 text-gray-600 mb-6">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span>{property.location}</span>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Property Details</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Grid3x3 className="w-4 h-4" />
                        <span className="text-sm font-medium">Bedrooms</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{property.specs.bedrooms}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Droplet className="w-4 h-4" />
                        <span className="text-sm font-medium">Bathrooms</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{property.specs.bathrooms}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Maximize2 className="w-4 h-4" />
                        <span className="text-sm font-medium">Area</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{property.specs.area} sqft</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">Listed</span>
                      </div>
                      <p className="text-sm text-gray-600">{new Date(property.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{property.description}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-1">
              <div className="bg-blue-50 rounded-lg p-6 sticky top-20">
                <div className="flex items-center gap-2 mb-4 text-blue-600">
                  <DollarSign className="w-6 h-6" />
                  <span className="text-3xl font-bold">{property.price.toLocaleString()}</span>
                </div>

                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-blue-600 text-white rounded-full text-sm font-semibold">
                    {property.propertyType}
                  </span>
                </div>

                <div className="space-y-4 mb-6 pb-6 border-b border-blue-200">
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wider font-semibold mb-1">Commission</p>
                    <p className="text-lg font-bold text-gray-900">{property.commission}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 uppercase tracking-wider font-semibold mb-1">City</p>
                    <p className="text-lg font-bold text-gray-900">{property.city}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-gray-900 text-lg">Contact Agent</h3>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Agent Name</p>
                    <p className="font-semibold text-gray-900">{property.dealerName}</p>
                  </div>

                  {property.dealerPhone && (
                    <a
                      href={`tel:${property.dealerPhone}`}
                      className="flex items-center gap-2 w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                    >
                      <Phone className="w-4 h-4" />
                      {property.dealerPhone}
                    </a>
                  )}

                  {property.dealerEmail && (
                    <a
                      href={`mailto:${property.dealerEmail}`}
                      className="flex items-center gap-2 w-full px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
                    >
                      <Mail className="w-4 h-4" />
                      Email
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Link to="/properties" className="text-blue-600 hover:text-blue-700 font-semibold">
            Back to Properties
          </Link>
        </div>
      </div>
    </div>
  );
};
