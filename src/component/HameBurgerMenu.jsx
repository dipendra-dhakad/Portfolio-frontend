import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const HamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className="md:hidden">
      {/* Hamburger Icon */}
      <button
        onClick={toggleMenu}
        className="p-2 text-gray-700 focus:outline-none"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Sidebar Menu */}
      <div
        className={`fixed inset-y-0 left-0 w-3/4 bg-white shadow-lg transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
      >
        <div className="flex justify-end p-4">
          <button
            onClick={toggleMenu}
            className="text-gray-700 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="mt-10 px-6">
          <ul className="space-y-6">
            <li>
              <Link
                to="/"
                onClick={closeMenu}
                className="block text-lg font-medium text-gray-700 hover:text-indigo-600"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                onClick={closeMenu}
                className="block text-lg font-medium text-gray-700 hover:text-indigo-600"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/experience"
                onClick={closeMenu}
                className="block text-lg font-medium text-gray-700 hover:text-indigo-600"
              >
                Experience
              </Link>
            </li>
            <li>
              <Link
                to="/projects"
                onClick={closeMenu}
                className="block text-lg font-medium text-gray-700 hover:text-indigo-600"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                onClick={closeMenu}
                className="block text-lg font-medium text-gray-700 hover:text-indigo-600"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-transparent bg-opacity-50 z-40"
          onClick={closeMenu}
        />
      )}
    </div>
  );
};

export default HamburgerMenu;
