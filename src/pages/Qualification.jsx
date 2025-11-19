import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.3,
    },
  },
};

function Qualification() {
  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="pt-24 pb-20 bg-gray-100 min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* SECTION HEADER */}
        <motion.h3
          variants={fadeUp}
          className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-16"
        >
          Qualification & <span className="text-blue-600">Education</span>
        </motion.h3>

        {/* TIMELINE CONTAINER */}
        <motion.div variants={stagger} className="relative border-l-4 border-blue-600 pl-10 space-y-14">

          {/* ITEM 2 */}
          <motion.div
            variants={fadeUp}
            whileHover={{ scale: 1.02 }}
            className="relative bg-white p-6 shadow-xl rounded-xl border border-gray-200 hover:border-blue-600 transition"
          >
            <div className="absolute -left-5 top-6 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">💻</span>
            </div>

            <h4 className="text-2xl font-semibold text-gray-900">Matric</h4>
            <p className="text-gray-600 mt-2">Tameer-e-Millyat High School</p>
            <p className="text-gray-500 mt-3 leading-relaxed">
            </p>
          </motion.div>


        </motion.div>

      </div>
    </motion.section>
  );
}

export default Qualification;
