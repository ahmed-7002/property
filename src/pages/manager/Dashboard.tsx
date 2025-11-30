import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Users, Building2, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useProperty } from '../../contexts/PropertyContext';
import { useTask } from '../../contexts/TaskContext';
import { localStorage as storageHelper } from '../../utils/localStorage';
import { PropertyCard } from '../../components/PropertyCard';

export const ManagerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { properties, deleteProperty, getPropertiesByManager } = useProperty();
  const { getTasksByManager, tasks } = useTask();

  const managerProperties = user ? getPropertiesByManager(user.id) : [];
  const managerTasks = user ? getTasksByManager(user.id) : [];
  const users = storageHelper.getUsers();
  const employees = users.filter((u: any) => u.role === 'employee');

  const handleDeleteProperty = (id: string) => {
    if (confirm('Are you sure you want to delete this property?')) {
      deleteProperty(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Manager Dashboard</h1>
          <p className="text-gray-600">Welcome, {user?.name}!</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Properties</p>
                <p className="text-3xl font-bold text-gray-900">{managerProperties.length}</p>
              </div>
              <Building2 className="w-10 h-10 text-blue-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Team Members</p>
                <p className="text-3xl font-bold text-gray-900">{employees.length}</p>
              </div>
              <Users className="w-10 h-10 text-green-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Active Tasks</p>
                <p className="text-3xl font-bold text-gray-900">
                  {managerTasks.filter((t) => t.status === 'pending').length}
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-orange-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Completed Tasks</p>
                <p className="text-3xl font-bold text-gray-900">
                  {managerTasks.filter((t) => t.status === 'completed').length}
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-600 opacity-20" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/manager/add-property"
            className="bg-blue-600 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <Plus className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-bold text-lg">Add Property</h3>
            <p className="text-sm text-blue-100">Create a new listing</p>
          </Link>

          <Link
            to="/manager/employees"
            className="bg-green-600 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <Users className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-bold text-lg">Manage Employees</h3>
            <p className="text-sm text-green-100">View and manage team</p>
          </Link>

          <Link
            to="/manager/assign-tasks"
            className="bg-purple-600 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <TrendingUp className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-bold text-lg">Assign Tasks</h3>
            <p className="text-sm text-purple-100">Create new tasks</p>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Your Properties</h2>
            <Link
              to="/manager/add-property"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              <Plus className="w-4 h-4" />
              Add Property
            </Link>
          </div>

          {managerProperties.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {managerProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  showEdit
                  showDelete
                  onEdit={(id) => {
                    window.location.href = `/manager/edit-property/${id}`;
                  }}
                  onDelete={handleDeleteProperty}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-4">No properties yet</p>
              <Link
                to="/manager/add-property"
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Create your first property listing
              </Link>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/manager/profile"
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-semibold"
            >
              Edit Profile
            </Link>
            <Link
              to="/manager/ads"
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-semibold"
            >
              Manage Ads
            </Link>
            <Link
              to="/properties"
              className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-semibold"
            >
              View All Properties
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
