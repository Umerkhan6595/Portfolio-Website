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
      staggerChildren: 0.25,
      delayChildren: 0.3,
    },
  },
};

function Services() {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="pt-24 pb-20 bg-gradient-to-brown from-white to-gray-100 min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.h3
          variants={fadeUp}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-14"
        >
          My <span className="text-blue-600">Services</span>
        </motion.h3>

        {/* Grid */}
        <motion.div
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {/* Service Card 1 */}
          <motion.div
            variants={fadeUp}
            whileHover={{
              scale: 1.05,
              rotate: 1,
            }}
            className="p-8 rounded-2xl shadow-xl bg-white border border-gray-200 hover:border-blue-500 transition duration-300 cursor-pointer"
          >
            <div className="text-4xl mb-4 text-blue-600">💻</div>
            <h4 className="text-2xl font-semibold text-gray-900 mb-2">
              Web Development
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Fast, modern, and responsive websites built with the latest
              technologies to bring your ideas to life.
            </p>
          </motion.div>

          {/* Service Card 2 */}
          <motion.div
            variants={fadeUp}
            whileHover={{
              scale: 1.05,
              rotate: 1,
            }}
            className="p-8 rounded-2xl shadow-xl bg-white border border-gray-200 hover:border-blue-500 transition duration-300 cursor-pointer"
          >
            <div className="text-4xl mb-4 text-purple-600">🎨</div>
            <h4 className="text-2xl font-semibold text-gray-900 mb-2">
              UI / UX Design
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Crafting visually appealing and user-friendly designs that enhance
              user experience and engagement.
            </p>
          </motion.div>

          {/* Service Card 3 */}
          <motion.div
            variants={fadeUp}
            whileHover={{
              scale: 1.05,
              rotate: 1,
            }}
            className="p-8 rounded-2xl shadow-xl bg-white border border-gray-200 hover:border-blue-500 transition duration-300 cursor-pointer"
          >
            <div className="text-4xl mb-4 text-green-600">🚀</div>
            <h4 className="text-2xl font-semibold text-gray-900 mb-2">
              Tech Consulting
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Providing expert advice to help businesses grow, optimize
              workflows, and use technology effectively.
            </p>
          </motion.div>
        </motion.div>

      </div>
    </motion.section>
  );
}

export default Services;
