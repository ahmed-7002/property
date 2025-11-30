import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Users, Zap } from 'lucide-react';
import { useProperty } from '../../contexts/PropertyContext';

export const Home: React.FC = () => {
  const { properties } = useProperty();
  const featuredProperties = properties.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Find Your Dream Property
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Discover thousands of properties for sale and rent. Connect with trusted dealers and property managers.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/properties"
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              Browse Properties
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/signup"
              className="px-8 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-400 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose PropertyHub?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Building2 className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Verified Properties</h3>
              <p className="text-gray-600">
                All properties are verified and listed by trusted dealers and property managers.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Direct Contact</h3>
              <p className="text-gray-600">
                Connect directly with property owners and dealers for transparent negotiations.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Zap className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">Easy to Use</h3>
              <p className="text-gray-600">
                Our platform makes it simple to search, filter, and find the perfect property.
              </p>
            </div>
          </div>
        </div>
      </section>

      {featuredProperties.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-bold">Featured Properties</h2>
              <Link
                to="/properties"
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
              >
                View All
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredProperties.map((property) => (
                <Link
                  key={property.id}
                  to={`/property/${property.id}`}
                  className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all"
                >
                  <div className="relative h-48 bg-gray-300 overflow-hidden">
                    {property.images.length > 0 ? (
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
                        <Building2 className="w-12 h-12 text-gray-500" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {property.title}
                    </h3>
                    <p className="text-blue-600 font-bold text-lg mb-1">
                      ${property.price.toLocaleString()}
                    </p>
                    <p className="text-gray-600 text-sm">{property.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Find Your Property?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Browse our extensive collection of properties or create an account to list your own.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/properties"
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Browse Now
            </Link>
            <Link
              to="/signup"
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              List Property
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
