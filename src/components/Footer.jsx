import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top section: Links + Search + Contact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

          {/* --- Pages / Quick Links --- */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Pages</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="hover:text-indigo-500 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-indigo-500 transition">
                  About
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-indigo-500 transition">
                  Services
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-indigo-500 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="/testimonial" className="hover:text-indigo-500 transition">
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* --- Search Bar --- */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Search</h4>
            <form className="flex border-2 rounded-2xl">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-2 rounded-l-md text-gray-900 focus: focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="bg-indigo-600 px-4 py-2 rounded-r-md hover:bg-indigo-700 transition"
              >
                Search
              </button>
            </form>
          </div>

          {/* --- Contact Info --- */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p>
              Email:{" "}
              <a
                href="mailto:info@example.com"
                className="hover:text-indigo-500 transition"
              >
                 umerkhanawan279@gmail.com
              </a>
            </p>
            <p>
              Phone:{" "}
              <a href="tel:+1234567890" className="hover:text-indigo-500 transition">
                +923372350921
              </a>
            </p>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Made By Umer Khan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
