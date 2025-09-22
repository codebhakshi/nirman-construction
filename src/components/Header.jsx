import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Brand */}
        <h1 className="text-xl font-bold text-gray-900">Nirman Constructions</h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          <a href="#home" className="text-sm text-gray-800 hover:text-yellow-600">Home</a>
          <a href="#services" className="text-sm text-gray-800 hover:text-yellow-600">Services</a>
          <a href="#projects" className="text-sm text-gray-800 hover:text-yellow-600">Projects</a>
          <a href="#contact" className="text-sm text-gray-800 hover:text-yellow-600">Contact</a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-800 text-2xl focus:outline-none"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 w-2/3 ease-in-out ${
          menuOpen ? 'max-h-60' : 'max-h-0'
        }`}
      >
        <nav className="px-4  pb-4 flex flex-col space-y-3">
          <a
            href="#home"
            onClick={closeMenu}
            className="text-sm text-gray-800 hover:text-yellow-600"
          >
            Home
          </a>
          <a
            href="#services"
            onClick={closeMenu}
            className="text-sm text-gray-800 hover:text-yellow-600"
          >
            Services
          </a>
          <a
            href="#projects"
            onClick={closeMenu}
            className="text-sm text-gray-800 hover:text-yellow-600"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={closeMenu}
            className="text-sm text-gray-800 hover:text-yellow-600"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
