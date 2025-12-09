import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* Logo and About */}
        <div>
          <Link to="/" className="flex items-center space-x-2 mb-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-xl">CR</span>
            </div>
            <h2 className="text-lg font-bold text-white group-hover:text-indigo-400 transition">ClothReview</h2>
          </Link>
          <p className="text-sm">
            Your trusted platform to explore and share honest clothing reviews.
            Fashion by the people, for the people.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-indigo-400 transition">Home</Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-indigo-400 transition">Products</Link>
            </li>
            <li>
              <Link to="/reviews" className="hover:text-indigo-400 transition">All Reviews</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-indigo-400 transition">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-indigo-400 transition">Contact</Link>
            </li>
            
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-white font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">
              <FaTwitter />
            </a>
          </div>
          <div className="mt-6">
            <h3 className="text-white font-semibold mb-3">Newsletter</h3>
            <p className="text-sm mb-2">Get the latest reviews in your inbox</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email"
                className="px-3 py-2 rounded-l-lg text-gray-800 text-sm focus:outline-none flex-1"
              />
              <button className="bg-indigo-600 px-4 py-2 rounded-r-lg hover:bg-indigo-700 transition text-white text-sm font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} ClothReview. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <Link to="/privacy" className="hover:text-indigo-400 transition">Privacy Policy</Link>
          <span>•</span>
          <Link to="/terms" className="hover:text-indigo-400 transition">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}