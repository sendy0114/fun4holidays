import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Users, Star, Phone, MessageCircle, Car, Bus } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const Vehicles = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const vehicles = [
    {
      id: 1,
      name: 'Toyota Alphard',
      category: 'luxury',
      capacity: '6 PAX',
      type: 'Luxury Van',
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=600&h=400&fit=crop&auto=format',
      features: ['Leather Seats', 'Climate Control', 'Entertainment System', 'Privacy Glass'],
      rating: 4.8,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Toyota%20Alphard',
      highlight: true
    },
    {
      id: 2,
      name: 'Mercedes S-Class W222',
      category: 'luxury',
      capacity: '4 PAX',
      type: 'Luxury Sedan',
      image: 'https://images.unsplash.com/photo-1617654112369-112a69d3b345?w=600&h=400&fit=crop&auto=format',
      features: ['Premium Interior', 'Massage Seats', 'Advanced Safety', 'Ambient Lighting'],
      rating: 4.9,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Mercedes%20S-Class',
      highlight: true
    },
    {
      id: 3,
      name: 'Mercedes E-Class W213',
      category: 'luxury',
      capacity: '4 PAX',
      type: 'Business Sedan',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop&auto=format',
      features: ['Business Class', 'WiFi', 'Professional Driver', 'Luggage Space'],
      rating: 4.7,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Mercedes%20E-Class'
    },
    {
      id: 4,
      name: 'Toyota Noah',
      category: 'standard',
      capacity: '6 PAX',
      type: 'Family Van',
      image: 'https://images.unsplash.com/photo-1549399157-c692481b2935?w=600&h=400&fit=crop&auto=format',
      features: ['Spacious', 'Air Conditioning', 'Luggage Space', 'Child Seats Available'],
      rating: 4.5,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Toyota%20Noah'
    },
    {
      id: 5,
      name: 'Honda Freed',
      category: 'standard',
      capacity: '6 PAX',
      type: 'Compact Van',
      image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop&auto=format',
      features: ['Fuel Efficient', 'Easy Access', 'Comfortable', 'Affordable'],
      rating: 4.4,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Honda%20Freed'
    },
    {
      id: 6,
      name: 'Toyota HiAce',
      category: 'group',
      capacity: '13 PAX',
      type: 'Minibus',
      image: 'https://images.unsplash.com/photo-1572089255162-5c318b8b87f2?w=600&h=400&fit=crop&auto=format',
      features: ['Group Travel', 'Luggage Storage', 'AC', 'Experienced Driver'],
      rating: 4.6,
      whatsappLink: 'https://wa.me/918826354170?text=Hello%20I%20would%20like%20to%20get%20prices%20for%20Toyota%20HiAce'
    },
    {
      id: 7,
      name: 'Golden Dragon Bus',
      category: 'group',
      capacity: '40 PAX',
      type: 'Tour Bus',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd0a8d9f5c?w=600&h=400&fit=crop&auto=format',
      features: ['Large Groups', 'Tour Guide', 'Comfortable Seating', 'PA System'],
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

  const filteredVehicles = useMemo(() => {
    return selectedCategory === 'all' 
      ? vehicles 
      : vehicles.filter(v => v.category === selectedCategory);
  }, [selectedCategory]);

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

        {/* Luxury Cars Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Step into the world of Luxury Experiences</h3>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {vehicles.filter(v => v.category === 'luxury').map((vehicle) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -15,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
                }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                {vehicle.highlight && (
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10">
                    <span className="px-2 py-1 sm:px-3 sm:py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-semibold rounded-full">
                      PREMIUM
                    </span>
                  </div>
                )}
                
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <ImageWithFallback
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                    <div className="flex items-center justify-between">
                      <div className="bg-white/90 backdrop-blur-sm px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500 fill-current" />
                          <span className="text-xs sm:text-sm font-medium text-gray-900">{vehicle.rating}</span>
                        </div>
                      </div>
                      <div className="bg-black/70 backdrop-blur-sm px-2 py-1 sm:px-3 sm:py-1 rounded-full">
                        <span className="text-white text-xs sm:text-sm font-medium">{vehicle.type}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  <div className="mb-4">
                    <h4 className="text-lg sm:text-xl sm:text-2xl font-bold text-gray-900 mb-2">{vehicle.name}</h4>
                    <div className="flex items-center gap-2 sm:gap-3 text-gray-600">
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="text-xs sm:text-sm font-medium">{vehicle.capacity}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4 sm:mb-6">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {vehicle.features.slice(0, 3).map((feature, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 sm:px-3 sm:py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <motion.button
                      href={vehicle.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors duration-200 flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <MessageCircle className="w-4 h-4" />
                      Enquire Now
                    </motion.button>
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
          </div>
        </motion.div>

        {/* Pricing Display */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-lg">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Sample Pricing (Dynamic with Currency Converter)</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 price" data-price="45">
                <span className="amount">S$ 45</span>
              </div>
              <div className="text-sm text-gray-600 per-person">Per Adult</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 price" data-price="700">
                <span className="amount">S$ 700</span>
              </div>
              <div className="text-sm text-gray-600 per-person">Per Day</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 price" data-price="120">
                <span className="amount">S$ 120</span>
              </div>
              <div className="text-sm text-gray-600 per-person">Per Hour</div>
            </div>
          </div>
          <p className="text-sm text-gray-500 text-center mt-4">
            Prices automatically convert based on selected currency in top-right corner
          </p>
        </div>

        {/* 100+ Options Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">100+ Options</h3>
            <p className="text-xl text-gray-600">Your journey, our priority</p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {vehicles.filter(v => v.category !== 'luxury').map((vehicle) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: vehicle.id * 0.1 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-36 sm:h-40 overflow-hidden">
                  <ImageWithFallback
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="text-xs font-medium">{vehicle.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 sm:p-4">
                  <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1">{vehicle.name}</h4>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <Users className="w-3 h-3" />
                    <span className="text-xs">{vehicle.capacity}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs">{vehicle.type}</span>
                  </div>

                  <div className="flex gap-2">
                    <motion.a
                      href={vehicle.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-green-500 text-white px-2 py-2 sm:px-3 sm:py-2 rounded-lg hover:bg-green-600 transition-colors duration-200 flex items-center justify-center text-xs font-medium"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <MessageCircle className="w-3 h-3 mr-1" />
                      Enquire
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
