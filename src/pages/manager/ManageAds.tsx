import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useProperty } from '../../contexts/PropertyContext';
import { PropertyCard } from '../../components/PropertyCard';
import { Building2 } from 'lucide-react';

export const ManageAds: React.FC = () => {
  const { user } = useAuth();
  const { deleteProperty, getPropertiesByManager } = useProperty();

  const managerProperties = user ? getPropertiesByManager(user.id) : [];

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this property?')) {
      deleteProperty(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Manage Ads</h1>
        <p className="text-gray-600 mb-8">Total properties: {managerProperties.length}</p>

        {managerProperties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {managerProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                showDelete
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No properties listed yet</p>
          </div>
        )}
      </div>
    </div>
  );
};
