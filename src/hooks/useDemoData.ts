import { useEffect } from 'react';
import { localStorage } from '../utils/localStorage';
import { hashPassword, generateId } from '../utils/crypto';

export const useDemoData = () => {
  useEffect(() => {
    const users = localStorage.getUsers();

    if (users.length === 0) {
      const demoUsers = [
        {
          id: generateId(),
          name: 'Ahmed Manager',
          email: 'manager@demo.com',
          passwordHash: hashPassword('password'),
          role: 'manager',
          createdAt: Date.now(),
        },
        {
          id: generateId(),
          name: 'Fatima Employee',
          email: 'employee@demo.com',
          passwordHash: hashPassword('password'),
          role: 'employee',
          createdAt: Date.now(),
        },
      ];

      localStorage.setUsers(demoUsers);
    }

    const properties = localStorage.getProperties();

    if (properties.length === 0) {
      const manager = localStorage.getUsers().find((u: any) => u.role === 'manager');

      if (manager) {
        const demoProperties = [
          {
            id: generateId(),
            title: 'Luxury Apartment in DHA',
            price: 2500000,
            location: 'DHA Phase 5, Karachi',
            city: 'Karachi',
            propertyType: 'Apartment',
            dealerName: 'Ahmed Properties',
            dealerPhone: '+92 300 1234567',
            dealerEmail: 'ahmed@properties.com',
            commission: 5,
            description:
              'Beautiful 3-bedroom apartment in the heart of DHA with modern amenities, parking, and 24/7 security. Close to schools, hospitals, and shopping centers.',
            specs: {
              bedrooms: 3,
              bathrooms: 2,
              area: 2500,
              floor: 4,
              furnishing: 'Semi-Furnished',
            },
            images: [
              'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600',
            ],
            managerId: manager.id,
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Modern House in Clifton',
            price: 5000000,
            location: 'Clifton Block 3, Karachi',
            city: 'Karachi',
            propertyType: 'House',
            dealerName: 'Ahmed Properties',
            dealerPhone: '+92 300 1234567',
            dealerEmail: 'ahmed@properties.com',
            commission: 8,
            description:
              'Stunning modern house with spacious garden, swimming pool, and home theater. Perfect for families looking for luxury living.',
            specs: {
              bedrooms: 4,
              bathrooms: 3,
              area: 5000,
              floor: 0,
              furnishing: 'Furnished',
            },
            images: [
              'https://images.pexels.com/photos/1507652/pexels-photo-1507652.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=600',
            ],
            managerId: manager.id,
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Apartment in Gulberg',
            price: 1800000,
            location: 'Gulberg III, Lahore',
            city: 'Lahore',
            propertyType: 'Apartment',
            dealerName: 'Ahmed Properties',
            dealerPhone: '+92 300 1234567',
            dealerEmail: 'ahmed@properties.com',
            commission: 4,
            description:
              'Well-maintained 2-bedroom apartment with all modern facilities. Located in a secure gated community with excellent amenities.',
            specs: {
              bedrooms: 2,
              bathrooms: 2,
              area: 1800,
              floor: 2,
              furnishing: 'Unfurnished',
            },
            images: [
              'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=600',
            ],
            managerId: manager.id,
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Commercial Space in I-10',
            price: 3000000,
            location: 'I-10/4, Islamabad',
            city: 'Islamabad',
            propertyType: 'Commercial',
            dealerName: 'Ahmed Properties',
            dealerPhone: '+92 300 1234567',
            dealerEmail: 'ahmed@properties.com',
            commission: 6,
            description:
              'Prime commercial space perfect for offices, retail, or business startups. High foot traffic, ample parking, and flexible lease terms.',
            specs: {
              bedrooms: 0,
              bathrooms: 2,
              area: 3000,
              floor: 1,
              furnishing: 'Unfurnished',
            },
            images: [
              'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=600',
            ],
            managerId: manager.id,
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
        ];

        localStorage.setProperties(demoProperties);
      }
    }
  }, []);
};
