import React from 'react';
import { motion } from 'framer-motion';

function Home() {
  return (
    <div className='bg-black'>
    <motion.section 
      className="pt-16 bg-gradient-to-red from-blue-500 to-purple-600 text-white min-h-screen flex items-center p-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col-reverse md:flex-row items-center justify-between">
        <div className="md:w-1/2 text-center md:text-left">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Hi, I'm <span className="text-yellow-300">Umer Khan</span>
          </motion.h2>

          <motion.p 
            className="text-xl md:text-2xl mb-8 text-gray-200"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            A passionate Full Stack Developer creating beautiful, fast, and modern website and web application experiences.
          </motion.p>

          <motion.div
            className="flex justify-center md:justify-start gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <a 
              href="/contact" 
              className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
        <motion.div 
          className="md:w-1/2 mb-10 md:mb-0 flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <img 
            src="/image.jpg" 
            alt="Hero Image" 
            className="rounded-2xl w-90 shadow-2xl border-4 border-white"
          />
        </motion.div>

      </div>
    </motion.section>
    </div>
  );
}

export default Home;
