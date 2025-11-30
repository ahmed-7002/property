import React from 'react';
import { Users, Target, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About PropertyHub</h1>
        <p className="text-xl text-gray-600 mb-12 max-w-3xl">
          We're revolutionizing the way people buy, sell, and manage properties by creating a transparent,
          user-friendly platform that connects buyers, sellers, and property professionals.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-gray-600">
              To simplify property transactions and make real estate accessible to everyone through technology
              and transparency.
            </p>
          </div>
          <div className="text-center">
            <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
            <p className="text-gray-600">
              To be the most trusted and user-friendly property platform, empowering millions to make informed
              decisions.
            </p>
          </div>
          <div className="text-center">
            <Award className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Values</h3>
            <p className="text-gray-600">
              Transparency, integrity, innovation, and customer-first approach in everything we do.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose PropertyHub?</h2>
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg mt-1">✓</span>
              <span>
                <strong>Verified Listings:</strong> All properties are verified by our team to ensure authenticity
                and accuracy.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg mt-1">✓</span>
              <span>
                <strong>Direct Communication:</strong> Connect directly with property owners and agents without
                intermediaries.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg mt-1">✓</span>
              <span>
                <strong>Advanced Search:</strong> Filter properties by price, location, type, and more to find exactly
                what you need.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg mt-1">✓</span>
              <span>
                <strong>Professional Tools:</strong> Managers and agents have access to powerful tools for managing
                properties and teams.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg mt-1">✓</span>
              <span>
                <strong>Task Management:</strong> Streamlined task assignment and tracking for property teams.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold text-lg mt-1">✓</span>
              <span>
                <strong>Secure Transactions:</strong> Safe and secure platform for all your property transactions.
              </span>
            </li>
          </ul>
        </div>

        <div className="border-t border-b border-gray-200 py-12 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            PropertyHub was founded with a simple vision: to transform the real estate industry through technology
            and transparency. What started as a small project has grown into a comprehensive platform serving
            thousands of users.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            We recognized the challenges in the traditional property market - outdated processes, lack of transparency,
            and difficulty connecting buyers with sellers. Our team of real estate experts and software developers came
            together to create a solution that addresses these pain points.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today, PropertyHub continues to evolve, adding new features and improving our platform based on user
            feedback. We're committed to making property transactions faster, easier, and more transparent for
            everyone.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have questions or feedback? We'd love to hear from you. Contact our team anytime.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
              <a href="mailto:info@propertyhub.com" className="text-blue-600 hover:text-blue-700">
                info@propertyhub.com
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
              <a href="tel:+923001234567" className="text-blue-600 hover:text-blue-700">
                +92 300 1234567
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
