import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* LEFT - LOGO */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="text-2xl font-bold text-blue-600 cursor-pointer"
        >
          Umer Khan
        </motion.div>

        {/* CENTER - NAV LINKS (Desktop) */}
        <nav className="hidden md:flex gap-10 text-gray-700 font-medium">
          <a href="/" className="hover:text-blue-600 transition">Home</a>
          <a href="/about" className="hover:text-blue-600 transition">About</a>
          <a href="/qualification" className="hover:text-blue-600 transition">Qualification</a>
          <a href="/services" className="hover:text-blue-600 transition">Services</a>
          <a href="/project" className="hover:text-blue-600 transition">Project</a>
          <a href="/testimonial" className="hover:text-blue-600 transition">Testimonial</a>
          <a href="/contact" className="hover:text-blue-600 transition">Contact</a>
        </nav>

        {/* RIGHT - LOGIN BUTTON */}
        <div className="hidden md:block">
          <a 
            href="/login" 
            className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition shadow"
          >
            Login
          </a>
        </div>

        {/* MOBILE MENU ICON */}
        <button 
          className="md:hidden flex flex-col gap-1"
          onClick={() => setOpen(!open)}
        >
          <span className={`w-6 h-1 bg-gray-800 rounded transition ${open ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`w-6 h-1 bg-gray-800 rounded transition ${open ? "opacity-0" : ""}`}></span>
          <span className={`w-6 h-1 bg-gray-800 rounded transition ${open ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white shadow-lg"
          >
            <nav className="flex flex-col items-center gap-5 py-5 text-gray-700 font-medium">
              <a href="/" className="hover:text-blue-600">Home</a>
              <a href="/about" className="hover:text-blue-600">About</a>
              <a href="/services" className="hover:text-blue-600">Services</a>
              <a href="/contact" className="hover:text-blue-600">Contact</a>

              {/* Mobile Login Button */}
              <a 
                href="/login" 
                className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition shadow"
              >
                Login
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
