import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-2xl font-bold gradient-text">Osto.one</span>
              </motion.div>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                to="/"
                className="border-transparent text-gray-900 hover:border-primary-500 hover:text-primary-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                Home
              </Link>
              <Link
                to="/endpoint-security"
                className="border-transparent text-gray-900 hover:border-primary-500 hover:text-primary-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                Endpoint Security
              </Link>
              <Link
                to="/network-security"
                className="border-transparent text-gray-900 hover:border-primary-500 hover:text-primary-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                Network Security
              </Link>
              <Link
                to="/cloud-security"
                className="border-transparent text-gray-900 hover:border-primary-500 hover:text-primary-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                Cloud Security
              </Link>
              <Link
                to="/compliance"
                className="border-transparent text-gray-900 hover:border-primary-500 hover:text-primary-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                Compliance & VAPT
              </Link>
              <Link
                to="/about"
                className="border-transparent text-gray-900 hover:border-primary-500 hover:text-primary-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
              >
                About Us
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            <Link
              to="/demo"
              className="btn-primary inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm"
            >
              Get Protected in 9 Minutes
            </Link>
          </div>
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="sm:hidden"
        >
          <div className="pt-2 pb-3 space-y-1">
            {[
              { path: '/', label: 'HOME' },
              { path: '/endpoint-security', label: 'ENDPOINT SECURITY' },
              { path: '/network-security', label: 'NETWORK SECURITY' },
              { path: '/cloud-security', label: 'CLOUD SECURITY' },
              { path: '/compliance', label: 'COMPLIANCE & VAPT' },
              { path: '/about', label: 'ABOUT US' }
            ].map((item) => (
              <motion.div
                key={item.path}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to={item.path}
                  className={`block pl-3 pr-4 py-2 border-l-4 text-base font-cyber ${location.pathname === item.path 
                    ? 'border-accent-500 text-accent-400 bg-cyberpunk-gray bg-opacity-30' 
                    : 'border-transparent text-gray-400 hover:text-accent-300 hover:border-accent-300'}`}
                  onClick={toggleMenu}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <div className="pt-4 pb-3 border-t border-cyberpunk-gray">
              <Link
                to="/demo"
                className="block w-full px-5 py-3 text-center font-cyber text-accent-400 bg-cyberpunk-gray hover:bg-cyberpunk-blue hover:bg-opacity-20 transition-colors duration-300"
                onClick={toggleMenu}
              >
                GET PROTECTED
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;