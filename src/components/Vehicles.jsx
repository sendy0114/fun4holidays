import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Star, Phone, MessageCircle, Car, Bus } from 'lucide-react';

const Vehicles = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const vehicles = [
    {
      id: 1,
      name: 'Toyota Alphard',
      category: 'luxury',
      capacity: '6 PAX',
      type: 'Luxury Van',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400&h=300&fit=crop',
      features: ['Leather Seats', 'Climate Control', 'Entertainment System'],
      rating: 4.8,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Toyota%20Alphard'
    },
    {
      id: 2,
      name: 'Mercedes S-Class W222',
      category: 'luxury',
      capacity: '4 PAX',
      type: 'Luxury Sedan',
      image: 'https://images.unsplash.com/photo-1617654112369-112a69d3b345?w=400&h=300&fit=crop',
      features: ['Premium Interior', 'Massage Seats', 'Advanced Safety'],
      rating: 4.9,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Mercedes%20S-Class'
    },
    {
      id: 3,
      name: 'Mercedes E-Class W213',
      category: 'luxury',
      capacity: '4 PAX',
      type: 'Business Sedan',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop',
      features: ['Business Class', 'WiFi', 'Professional Driver'],
      rating: 4.7,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Mercedes%20E-Class'
    },
    {
      id: 4,
      name: 'Toyota Noah',
      category: 'standard',
      capacity: '6 PAX',
      type: 'Family Van',
      image: 'https://images.unsplash.com/photo-1549399157-c692481b2935?w=400&h=300&fit=crop',
      features: ['Spacious', 'Air Conditioning', 'Luggage Space'],
      rating: 4.5,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Toyota%20Noah'
    },
    {
      id: 5,
      name: 'Honda Freed',
      category: 'standard',
      capacity: '6 PAX',
      type: 'Compact Van',
      image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=400&h=300&fit=crop',
      features: ['Fuel Efficient', 'Easy Access', 'Comfortable'],
      rating: 4.4,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Honda%20Freed'
    },
    {
      id: 6,
      name: 'Toyota HiAce',
      category: 'group',
      capacity: '13 PAX',
      type: 'Minibus',
      image: 'https://images.unsplash.com/photo/1572089255162-5c318b8b87f2?w=400&h=300&fit=crop',
      features: ['Group Travel', 'Luggage Storage', 'AC'],
      rating: 4.6,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Toyota%20HiAce'
    },
    {
      id: 7,
      name: 'Golden Dragon Bus',
      category: 'group',
      capacity: '40 PAX',
      type: 'Tour Bus',
      image: 'https://images.unsplash.com/photo/1544620347-c4fd0a8d9f5c?w=400&h=300&fit=crop',
      features: ['Large Groups', 'Tour Guide', 'Comfortable Seating'],
      rating: 4.7,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Golden%20Dragon%20Bus'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Vehicles', icon: <Car className="w-5 h-5" /> },
    { id: 'luxury', name: 'Luxury Cars', icon: <Star className="w-5 h-5" /> },
    { id: 'standard', name: 'Standard', icon: <Car className="w-5 h-5" /> },
    { id: 'group', name: 'Group Transport', icon: <Bus className="w-5 h-5" /> }
  ];

  const filteredVehicles = selectedCategory === 'all' 
    ? vehicles 
    : vehicles.filter(v => v.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="vehicles" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
            WHAT WE OFFER
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Perfect Ride
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From luxury cars to affordable transfers, we offer everything for safe, comfortable, and convenient travel
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.icon}
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Vehicle Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredVehicles.map((vehicle) => (
            <motion.div
              key={vehicle.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
              }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{vehicle.rating}</span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-white text-sm font-medium">{vehicle.type}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{vehicle.name}</h3>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">Capacity: {vehicle.capacity}</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {vehicle.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    href={vehicle.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors duration-200 flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <MessageCircle className="w-4 h-4" />
                    Enquire Now
                  </motion.a>
                  <motion.button
                    className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = '#contact'}
                  >
                    <Phone className="w-4 h-4" />
                    Call Us
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">100+ Options Available</h3>
            <p className="text-lg mb-6 opacity-90">Your journey, our priority - Find the perfect vehicle for your needs</p>
            <motion.button
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '#contact'}
            >
              View All Options
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Vehicles;
