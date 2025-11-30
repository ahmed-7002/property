import React, { createContext, useContext, useState, useEffect } from 'react';
import { Property, PropertyContextType, PropertyFilters } from '../types';
import { localStorage } from '../utils/localStorage';
import { generateId } from '../utils/crypto';

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export const PropertyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    const saved = localStorage.getProperties();
    setProperties(saved);
  }, []);

  const addProperty = (property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProperty: Property = {
      ...property,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updated = [...properties, newProperty];
    setProperties(updated);
    localStorage.setProperties(updated);
  };

  const updateProperty = (id: string, updates: Partial<Property>) => {
    const updated = properties.map((p) =>
      p.id === id
        ? {
            ...p,
            ...updates,
            updatedAt: Date.now(),
          }
        : p
    );
    setProperties(updated);
    localStorage.setProperties(updated);
  };

  const deleteProperty = (id: string) => {
    const updated = properties.filter((p) => p.id !== id);
    setProperties(updated);
    localStorage.setProperties(updated);
  };

  const getPropertyById = (id: string): Property | undefined => {
    return properties.find((p) => p.id === id);
  };

  const getPropertiesByManager = (managerId: string): Property[] => {
    return properties.filter((p) => p.managerId === managerId);
  };

  const searchProperties = (query: string, filters?: PropertyFilters): Property[] => {
    return properties.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase()) ||
        p.dealerName.toLowerCase().includes(query.toLowerCase());

      const matchesPrice =
        !filters?.minPrice || !filters?.maxPrice || (p.price >= filters.minPrice && p.price <= filters.maxPrice);

      const matchesCity = !filters?.city || p.city.toLowerCase() === filters.city.toLowerCase();

      const matchesType = !filters?.propertyType || p.propertyType === filters.propertyType;

      return matchesQuery && matchesPrice && matchesCity && matchesType;
    });
  };

  return (
    <PropertyContext.Provider
      value={{
        properties,
        addProperty,
        updateProperty,
        deleteProperty,
        getPropertyById,
        getPropertiesByManager,
        searchProperties,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperty = (): PropertyContextType => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperty must be used within PropertyProvider');
  }
  return context;
};
