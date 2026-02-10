import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Shield, Clock, CheckCircle, Phone, MessageCircle, Mail } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      number: '10,000+',
      label: 'Happy Travelers',
      description: 'Satisfied customers from around the world'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      number: '50+',
      label: 'Tour Packages',
      description: 'Comprehensive travel solutions'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      number: '15+',
      label: 'Years Experience',
      description: 'Expert travel planning'
    },
    {
      icon: <Award className="w-8 h-8" />,
      number: '24/7',
      label: 'Support',
      description: 'Round-the-clock assistance'
    }
  ];

  const values = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Trust & Safety',
      description: 'Registered with Singapore Tourism Board (TA03245) ensuring complete reliability and safety for all our travelers.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Expert Team',
      description: 'Professional travel experts with deep knowledge of Singapore and destinations across Asia.'
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Global Reach',
      description: 'Serving travelers worldwide with offices in Singapore and India for seamless coordination.'
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Quality Service',
      description: 'Committed to delivering exceptional experiences with attention to every detail.'
    }
  ];

  const team = [
    {
      name: 'Singapore Office',
      type: 'Head Office',
      address: 'BLK 202B Seng Kang East Road #02-70 Singapore - 542202',
      phone: '+65 94367353',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop&auto=format'
    },
    {
      name: 'India Office',
      type: 'Regional Office',
      address: 'JMD-1208, Block L Ext., Mohan Garden, New Delhi - 110059',
      phone: '+91 8826354170',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop&auto=format'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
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
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
            ABOUT NEXTGEN TOURS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trust Our Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a team of professional travel experts dedicated to creating unforgettable journeys with comfort, care, and convenience
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-16">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 order-2 lg:order-1"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Your Trusted Travel Partner</h3>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                NextGen Tours is a premier travel agency registered with the Singapore Tourism Board (License No: TA03245). 
                With over 15 years of experience in the travel industry, we have successfully served thousands of travelers 
                from around the world.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
                Our mission is to provide exceptional travel experiences that combine comfort, care, and convenience. 
                Whether you're looking for luxury transportation, guided tours, or comprehensive travel packages, 
                our team of experts is here to make your journey unforgettable.
              </p>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                From our headquarters in Singapore to our regional office in India, we maintain the highest standards 
                of service quality and customer satisfaction. Trust us to be your partner in exploring the best 
                that Singapore and beyond have to offer.
              </p>
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 sm:p-6 border border-blue-100">
              <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Get in Touch</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm sm:text-base">Singapore</div>
                    <div className="text-gray-600 text-sm">+65 94367353</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm sm:text-base">India</div>
                    <div className="text-gray-600 text-sm">+91 8826354170</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm sm:text-base">WhatsApp</div>
                    <div className="text-gray-600 text-sm">+91 9220253901</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm sm:text-base">Email</div>
                    <div className="text-gray-600 text-sm">info@nextgentours.net</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                  }}
                  className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-base sm:text-lg font-semibold text-gray-800 mb-1">{stat.label}</div>
                  <div className="text-xs sm:text-sm text-gray-600">{stat.description}</div>
                </motion.div>
              ))}
            </div>

            {/* License Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 sm:p-8 text-white text-center"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h4 className="text-xl sm:text-2xl font-bold mb-2">Officially Licensed</h4>
              <p className="text-base sm:text-lg opacity-90 mb-2">Singapore Tourism Board</p>
              <div className="inline-block px-3 sm:px-4 py-2 bg-white/20 rounded-full">
                <span className="font-semibold text-sm sm:text-base">License No: TA03245</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h3>
            <p className="text-gray-600">The principles that guide everything we do</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                }}
                className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white mb-4">
                  {value.icon}
                </div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{value.title}</h4>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Offices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Offices</h3>
            <p className="text-gray-600">Strategically located to serve you better</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {team.map((office, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-40 sm:h-48">
                  <img
                    src={office.image}
                    alt={office.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h4 className="text-lg sm:text-xl font-bold">{office.name}</h4>
                    <p className="text-sm opacity-90">{office.type}</p>
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      </div>
                      <p className="text-gray-600 text-xs sm:text-sm">{office.address}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                      <span className="text-gray-700 font-medium text-sm sm:text-base">{office.phone}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
