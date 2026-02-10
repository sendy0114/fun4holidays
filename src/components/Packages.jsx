import React from 'react';
import { motion } from 'framer-motion';
import { Plane, MapPin, Calendar, Users, Shield, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const Packages = () => {
  const packages = [
    {
      id: 1,
      title: 'Seamless Transfers & Comfortable Transport',
      description: 'We offer hassle-free airport transfers on a private basis, along with a wide range of transport options to suit your needs.',
      icon: <Plane className="w-8 h-8" />,
      features: [
        'Private Airport Transfers',
        'Professional Drivers',
        '24/7 Availability',
        'Meet & Greet Service',
        'Luggage Assistance',
        'Real-time Flight Tracking'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'Tailored Tours & Sightseeing',
      description: 'Explore the best of your destination with our private tours and seat-in-coach options. We offer guided city tours, special sightseeing experiences, and activity-based excursions.',
      icon: <MapPin className="w-8 h-8" />,
      features: [
        'Private Guided Tours',
        'City Sightseeing',
        'Cultural Experiences',
        'Adventure Activities',
        'Photography Tours',
        'Customizable Itineraries'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      title: 'Customizable Travel Packages',
      description: 'Our all-in-one tour packages provide not only transportation but also comfortable stays, exciting sightseeing, and engaging activities.',
      icon: <Calendar className="w-8 h-8" />,
      features: [
        'All-inclusive Packages',
        'Hotel Accommodations',
        'Daily Breakfast',
        'Sightseeing Tours',
        'Activity Bookings',
        'Flexible Scheduling'
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 4,
      title: 'Support & Trusted Expertise',
      description: 'With years of experience, we offer around-the-clock support to ensure a smooth journey. From booking inquiries to real-time assistance during your trip.',
      icon: <Shield className="w-8 h-8" />,
      features: [
        '24/7 Customer Support',
        'Expert Travel Advisors',
        'Emergency Assistance',
        'Travel Insurance Options',
        'Multilingual Staff',
        'Local Expertise'
      ],
      color: 'from-green-500 to-teal-500'
    }
  ];

  const popularDestinations = [
    {
      name: 'Singapore City Tour',
      duration: '4 Hours',
      price: 'From $45',
      image: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=400&h=250&fit=crop',
      highlights: ['Marina Bay', 'Gardens by the Bay', 'Sentosa Island']
    },
    {
      name: 'Universal Studios',
      duration: 'Full Day',
      price: 'From $75',
      image: 'https://images.unsplash.com/photo-1590144662036-33bf0ebd2c7d?w=400&h=250&fit=crop',
      highlights: ['Theme Park', 'Shows', 'Dining']
    },
    {
      name: 'Night Safari',
      duration: '3 Hours',
      price: 'From $35',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop',
      highlights: ['Wildlife', 'Tram Ride', 'Cultural Show']
    }
  ];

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
    <section id="packages" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium mb-4">
            EXPLORE OUR POPULAR PACKAGES
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Singapore Like Never Before
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive travel solutions designed to make your journey unforgettable
          </p>
        </motion.div>

        {/* Main Packages */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16 px-4"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "0 30px 60px rgba(0,0,0,0.15)"
              }}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pkg.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative p-4 sm:p-6 sm:p-8">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${pkg.color} rounded-2xl flex items-center justify-center text-white mb-4 sm:mb-6 shadow-lg`}
                >
                  {pkg.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl sm:text-2xl font-bold text-gray-900 mb-3">{pkg.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">{pkg.description}</p>

                {/* Features */}
                <div className="space-y-2 sm:space-y-3 mb-6">
                  {pkg.features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* CTA Button */}
                <motion.button
                  className={`w-full bg-gradient-to-r ${pkg.color} text-white px-4 py-3 sm:px-6 sm:py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.location.href = '#contact'}
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Popular Destinations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 px-4"
        >
          <div className="text-center mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Popular Singapore Experiences</h3>
            <p className="text-gray-600 text-sm sm:text-base">Handpicked tours loved by our travelers</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {popularDestinations.map((destination, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                }}
                className="group cursor-pointer"
                onClick={() => window.location.href = '#contact'}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="relative h-40 sm:h-48 lg:h-56 overflow-hidden">
                    <ImageWithFallback
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 text-white">
                      <h4 className="text-lg sm:text-xl font-bold mb-1">{destination.name}</h4>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                          {destination.duration}
                        </span>
                        <span className="font-semibold">{destination.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 sm:mt-4">
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {destination.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 sm:px-3 sm:py-1 bg-gray-100 text-gray-700 text-xs sm:text-sm rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-6 sm:p-8 md:p-12 text-white text-center px-4"
        >
          <h3 className="text-xl sm:text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Why Travel With NextGen Tours?</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { number: '10K+', label: 'Happy Travelers' },
              { number: '50+', label: 'Tour Packages' },
              { number: '15+', label: 'Years Experience' },
              { number: '24/7', label: 'Support' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-sm sm:text-base md:text-lg opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Packages;
