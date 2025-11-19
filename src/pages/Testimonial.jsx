import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const testimonials = [
  {
    name: "Client Name",
    feedback: "Amazing work! Highly recommend.",
    avatar: "/image 1.jpg",
  },
  {
    name: "Another Client",
    feedback: "Delivered on time and exceeded expectations.",
    avatar: "/image 2.jpg",
  },
  {
    name: "Happy Customer",
    feedback: "Professional, creative, and easy to work with.",
    avatar: "/image 3.jpg",
  },
];

function Testimonial() {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="pt-24 pb-20 bg-gray-50 min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.h3
          variants={fadeUp}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-14"
        >
          What <span className="text-blue-600">Clients Say</span>
        </motion.h3>

        {/* Testimonials Grid */}
        <motion.div
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:border-blue-500 transition duration-300 cursor-pointer"
            >
              <div className="flex items-center mb-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-16 h-16 rounded-full mr-4 border-2 border-blue-500"
                />
                <h4 className="text-lg font-semibold text-gray-900">{t.name}</h4>
              </div>
              <p className="text-gray-600 italic">"{t.feedback}"</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Testimonial;
