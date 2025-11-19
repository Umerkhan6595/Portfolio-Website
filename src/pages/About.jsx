import React from "react";
import { motion } from "framer-motion";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 }
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0 }
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0 }
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

function About() {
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
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-14"
        >
          About <span className="text-blue-600">Me</span>
        </motion.h3>

        <motion.div 
          variants={staggerContainer}
          className="flex flex-col md:flex-row items-center gap-12"
        >

          {/* Left - Image Card */}
          <motion.div 
            variants={fadeLeft}
            className="md:w-1/2 flex justify-center"
          >
            <motion.div 
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl shadow-xl overflow-hidden border border-gray-200 bg-white p-3"
            >
              <img 
                src="/image.jpg"
                alt="Your Photo"
                className="rounded-2xl w-80 md:w-96 object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right - Text */}
          <motion.div 
            variants={fadeRight}
            className="md:w-1/2"
          >
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
              I’m a <span className="font-semibold text-blue-600">full-stack developer</span> 
              who loves creating modern, clean, and user-centric digital experiences.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mt-4">
              With strong experience in <span className="font-semibold">React, Node.js, 
              Tailwind CSS, and UI/UX</span>, I build scalable,
              responsive, and beautiful web applications that help brands and businesses grow.
            </p>

            <motion.div
              variants={fadeUp}
              className="mt-8"
            >
              <a 
                href="/projects"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-blue-700 transition duration-300"
              >
                View My Work
              </a>
            </motion.div>
          </motion.div>

        </motion.div>

        {/* Skills Section */}
        <motion.div 
          variants={fadeUp}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">
            Skills & Technologies
          </h3>

          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 justify-center"
          >
            {[
              { name: "React", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
              { name: "Node.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
              { name: "JavaScript", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
              { name: "Tailwind CSS", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
              { name: "MongoDB", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
              { name: "Next.js", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
              { name: "Git", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
              { name: "Express", src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" }
            ].map((skill, index) => (
              <motion.div 
                key={index}
                variants={fadeUp}
                whileHover={{ scale: 1.15, rotate: 2 }}
                className="flex flex-col items-center"
              >
                <img src={skill.src} alt={skill.name} className="w-16 h-16 mb-3" />
                <p className="text-gray-700 font-medium">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>

      </div>
    </motion.section>
  );
}

export default About;
