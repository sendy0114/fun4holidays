import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      location: "Hong Kong",
      rating: 5,
      tour: "Singapore City Tour",
      image: "https://images.unsplash.com/photo-1494790108755-2616b6127ba7?w=100&h=100&fit=crop&crop=face",
      testimonial: "Amazing experience! Our guide was knowledgeable and friendly. The Marina Bay Sands tour was breathtaking, especially the light show. NextGen Tours made everything seamless from pickup to drop-off.",
      date: "January 2024"
    },
    {
      id: 2,
      name: "Michael Roberts",
      location: "Australia",
      rating: 5,
      tour: "Universal Studios Package",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      testimonial: "Best theme park experience ever! The skip-the-line tickets were worth every penny. Our kids had the time of their lives. The luxury transport made the day even better.",
      date: "December 2023"
    },
    {
      id: 3,
      name: "Priya Sharma",
      location: "India",
      rating: 4,
      tour: "Night Safari & Airport Transfer",
      image: "https://images.unsplash.com/photo-1544005173-67a030e5b0c3?w=100&h=100&fit=crop&crop=face",
      testimonial: "The Night Safari was magical! Our driver was punctual and the vehicle was spotless. Email communication was excellent for booking. Highly recommend NextGen Tours!",
      date: "February 2024"
    },
    {
      id: 4,
      name: "David Kim",
      location: "South Korea",
      rating: 5,
      tour: "Luxury Airport Transfer",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f2d?w=100&h=100&fit=crop&crop=face",
      testimonial: "Premium service from start to finish. The Mercedes S-Class transfer was perfect for our family. Professional driver, clean vehicle, and competitive pricing. Will definitely book again!",
      date: "January 2024"
    },
    {
      id: 5,
      name: "Emma Wilson",
      location: "United Kingdom",
      rating: 5,
      tour: "Gardens by the Bay Tour",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      testimonial: "Absolutely stunning! The garden light show exceeded expectations. Our tour guide was passionate about Singapore's history and culture. The Toyota Alphard was comfortable for our group of 6.",
      date: "November 2023"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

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
    <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
            CUSTOMER REVIEWS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real experiences from real customers who trusted NextGen Tours for their Singapore adventures
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="overflow-hidden"
          >
            <motion.div
              animate={{ x: -currentIndex * 100 + "%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="flex"
            >
              {testimonials.map((testimonial) => (
                <motion.div
                  key={testimonial.id}
                  variants={itemVariants}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                    {/* Customer Info */}
                    <div className="flex flex-col items-center mb-6">
                      <div className="relative mb-4">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                        />
                        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <Quote className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{testimonial.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex">
                          {renderStars(testimonial.rating)}
                        </div>
                        <span className="text-sm text-gray-600">({testimonial.rating}.0)</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="text-sm">{testimonial.location}</span>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm">{testimonial.date}</span>
                      </div>
                    </div>

                    {/* Testimonial Content */}
                    <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                      "{testimonial.testimonial}"
                    </blockquote>

                    {/* Tour Info */}
                    <div className="bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-800 font-medium">
                        🎯 {testimonial.tour}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-gray-100 transition-colors duration-200 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-gray-100 transition-colors duration-200 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-blue-600 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">4.8/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
            <div className="text-gray-600">Would Recommend</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
