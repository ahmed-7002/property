import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Grid3x3, Droplet, Maximize2, ChevronRight } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  showDelete?: boolean;
  onDelete?: (id: string) => void;
  showEdit?: boolean;
  onEdit?: (id: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, showDelete, onDelete, showEdit, onEdit }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <div className="relative overflow-hidden h-48 bg-gray-200">
        {property.images.length > 0 ? (
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
            <Grid3x3 className="w-12 h-12 text-gray-500" />
          </div>
        )}
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {property.propertyType}
        </div>
        {property.images.length > 1 && (
          <div className="absolute bottom-2 left-2 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs font-medium">
            {property.images.length} photos
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {property.title}
        </h3>

        <div className="flex items-center text-gray-600 text-sm mb-3">
          <MapPin className="w-4 h-4 mr-1 text-blue-600 flex-shrink-0" />
          <span className="truncate">{property.location}</span>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3 text-xs text-gray-600">
          <div className="flex items-center space-x-1">
            <Grid3x3 className="w-3 h-3 text-gray-400" />
            <span>{property.specs.bedrooms} Bed</span>
          </div>
          <div className="flex items-center space-x-1">
            <Droplet className="w-3 h-3 text-gray-400" />
            <span>{property.specs.bathrooms} Bath</span>
          </div>
          <div className="flex items-center space-x-1">
            <Maximize2 className="w-3 h-3 text-gray-400" />
            <span>{property.specs.area} sqft</span>
          </div>
        </div>

        <div className="border-t pt-3 flex items-center justify-between">
          <div>
            <div className="flex items-center text-blue-600 font-bold">
              <DollarSign className="w-5 h-5" />
              <span className="text-lg">{property.price.toLocaleString()}</span>
            </div>
            <div className="text-xs text-gray-500">
              by {property.dealerName}
            </div>
          </div>
          <Link
            to={`/property/${property.id}`}
            className="p-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        {(showDelete || showEdit) && (
          <div className="mt-3 pt-3 border-t flex gap-2">
            {showEdit && onEdit && (
              <button
                onClick={() => onEdit(property.id)}
                className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors font-medium"
              >
                Edit
              </button>
            )}
            {showDelete && onDelete && (
              <button
                onClick={() => onDelete(property.id)}
                className="flex-1 px-3 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors font-medium"
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
