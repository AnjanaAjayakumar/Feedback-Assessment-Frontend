import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const token = localStorage.getItem('token');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white">
          Feedback App
        </Link>

        {/* Hamburger for mobile */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Links */}
        <ul
          className={`flex-col md:flex-row md:flex md:space-x-6 absolute md:static bg-gradient-to-r from-blue-600 to-blue-800 md:bg-transparent w-full md:w-auto left-0 top-[64px] md:top-auto transition-all duration-300 ease-in-out ${
            isOpen ? 'flex' : 'hidden'
          }`}
        >
          <li>
            <Link
              to="/"
              className="block text-white hover:bg-blue-500 px-4 py-2 rounded-md transition duration-300"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>

          {!token && (
            <li>
              <Link
                to="/signup"
                className="block text-white hover:bg-blue-500 px-4 py-2 rounded-md transition duration-300"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </li>
          )}

          {!token && (
            <li>
              <Link
                to="/signin"
                className="block text-white hover:bg-blue-500 px-4 py-2 rounded-md transition duration-300"
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
            </li>
          )}

          {token && (
            <li>
              <Link
                to="/feedback"
                className="block text-white hover:bg-blue-500 px-4 py-2 rounded-md transition duration-300"
                onClick={() => setIsOpen(false)}
              >
                Feedback
              </Link>
            </li>
          )}

          <li>
            <Link
              to="/admin"
              className="block text-white hover:bg-blue-500 px-4 py-2 rounded-md transition duration-300"
              onClick={() => setIsOpen(false)}
            >
              Admin
            </Link>
          </li>

          {token && (
            <li>
              <button
                onClick={() => {
                  localStorage.removeItem('token');
                  window.location.reload();
                }}
                className="block w-full text-left text-white hover:bg-red-500 px-4 py-2 rounded-md transition duration-300"
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
