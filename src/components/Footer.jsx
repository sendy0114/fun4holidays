import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Packages', href: '#packages' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Airport Transfers', href: '#packages' },
    { name: 'City Tours', href: '#packages' },
    { name: 'Private Transportation', href: '#vehicles' },
    { name: 'Custom Packages', href: '#packages' },
    { name: 'Travel Gallery', href: '#gallery' }
  ];

  const contactInfo = [
    { icon: <Phone className="w-4 h-4" />, text: "+65 94367353" },
    { icon: <MessageCircle className="w-4 h-4" />, text: "+91 8826354170" },
    { icon: <Mail className="w-4 h-4" />, text: "info@nextgentours.net" }
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook', isPlaceholder: true },
    { icon: <Instagram className="w-5 h-5" />, href: 'https://www.instagram.com/nextgen_tour_?igsh=MThqcno5N3JlcWp6aA==', label: 'Instagram' },
    { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter', isPlaceholder: true },
    { icon: <Youtube className="w-5 h-5" />, href: '#', label: 'YouTube', isPlaceholder: true }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 order-1 lg:order-1"
          >
            <motion.h3 
              className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              NextGen Tours
            </motion.h3>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">We craft unforgettable journeys with comfort, care, and convenience. Your trusted travel partner for exploring Singapore and beyond.</p>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 sm:px-3 sm:py-1 bg-green-500/20 text-green-400 rounded-full text-xs sm:text-sm font-medium border border-green-500/30">
                ✓ Licensed TA03245
              </span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4 order-2 lg:order-2"
          >
            <h4 className="text-base sm:text-lg font-semibold mb-4 text-sm sm:text-base">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200 flex items-center gap-2 text-sm sm:text-base"
                  >
                    <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4 order-3 lg:order-3"
          >
            <h4 className="text-base sm:text-lg font-semibold mb-4 text-sm sm:text-base">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a
                    href={service.href}
                    className="text-gray-300 hover:text-purple-400 transition-colors duration-200 flex items-center gap-2 text-sm sm:text-base"
                  >
                    <span className="w-1 h-1 bg-purple-400 rounded-full"></span>
                    {service.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-4 order-4 lg:order-4"
          >
            <h4 className="text-base sm:text-lg font-semibold mb-4 text-sm sm:text-base">Contact Us</h4>
            <div className="space-y-3">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 text-gray-300 text-sm sm:text-base"
                >
                  <span className="text-blue-400">{info.icon}</span>
                  <span className="text-sm sm:text-base">{info.text}</span>
                </motion.div>
              ))}
            </div>
            
            {/* Social Links */}
            <div className="pt-4">
              <h5 className="text-sm font-medium mb-3 text-gray-400">Follow Us</h5>
              <div className="flex space-x-2 sm:space-x-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.isPlaceholder ? undefined : social.href}
                    target={social.isPlaceholder ? undefined : "_blank"}
                    rel={social.isPlaceholder ? undefined : "noopener noreferrer"}
                    aria-label={social.label}
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      social.isPlaceholder 
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed' 
                        : 'bg-gray-800 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500'
                    }`}
                    whileHover={social.isPlaceholder ? {} : { 
                      scale: 1.1,
                      rotate: 360
                    }}
                    whileTap={social.isPlaceholder ? {} : { scale: 0.9 }}
                    transition={{ duration: 0.6 }}
                    onClick={(e) => social.isPlaceholder && e.preventDefault()}
                  >
                    <span className="w-4 h-4 sm:w-5 sm:h-5">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-800 px-4"
        >
          <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl p-4 sm:p-6 border border-gray-800">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <div>
                <h4 className="text-lg sm:text-xl font-semibold mb-2 text-sm sm:text-base">Stay Updated with Travel Deals</h4>
                <p className="text-gray-400 text-sm sm:text-base">Subscribe to our newsletter for exclusive offers and travel tips</p>
              </div>
              <motion.button
                className="px-4 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap text-sm sm:text-base"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '#contact'}
              >
                Subscribe Now
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm sm:text-base">
              © {new Date().getFullYear()} NextGen Tours. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm sm:text-base">
              <button 
                onClick={() => alert('Privacy Policy page coming soon!')}
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => alert('Terms of Service page coming soon!')}
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
              >
                Terms of Service
              </button>
              <button 
                onClick={() => alert('Cookie Policy page coming soon!')}
                className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
              >
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 sm:bottom-8 right-6 sm:right-8 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
      </motion.button>
    </footer>
  );
};

export default Footer;
