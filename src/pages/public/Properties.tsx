import React, { useState, useEffect } from 'react';
import { SearchBar } from '../../components/SearchBar';
import { PropertyCard } from '../../components/PropertyCard';
import { useProperty } from '../../contexts/PropertyContext';
import { PropertyFilters } from '../../types';

export const Properties: React.FC = () => {
  const { properties, searchProperties } = useProperty();
  const [displayedProperties, setDisplayedProperties] = useState(properties);

  useEffect(() => {
    setDisplayedProperties(properties);
  }, [properties]);

  const handleSearch = (query: string, filters: PropertyFilters) => {
    const results = searchProperties(query, filters);
    setDisplayedProperties(results);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Properties</h1>
        <p className="text-gray-600 mb-8">
          Showing {displayedProperties.length} of {properties.length} properties
        </p>

        <SearchBar onSearch={handleSearch} showFilters />

        {displayedProperties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-4">No properties found</p>
            <p className="text-gray-500">Try adjusting your search filters</p>
          </div>
        )}
      </div>
    </div>
  );
};
