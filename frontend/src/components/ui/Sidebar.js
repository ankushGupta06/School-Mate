import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ 
  items = [], 
  isOpen = true, 
  onToggle = () => {},
  className = '' 
}) => {
  const location = useLocation();
  
  const sidebarVariants = {
    open: { width: 280, opacity: 1 },
    closed: { width: 80, opacity: 1 }
  };
  
  const itemVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: -20, opacity: 0 }
  };
  
  return (
    <motion.div
      className={`h-full bg-white border-r border-gray-200 shadow-lg ${className}`}
      variants={sidebarVariants}
      animate={isOpen ? 'open' : 'closed'}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <motion.h2 
            className="text-xl font-bold text-gray-900"
            variants={itemVariants}
            animate={isOpen ? 'open' : 'closed'}
          >
            {isOpen ? 'School MS' : 'MS'}
          </motion.h2>
          <button
            onClick={onToggle}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        
        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {items.map((item, index) => {
            const isActive = location.pathname.startsWith(item.path);
            
            return (
              <motion.div
                key={item.path}
                variants={itemVariants}
                animate={isOpen ? 'open' : 'closed'}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={item.path}
                  className={`flex items-center px-3 py-3 rounded-lg transition-all duration-200 group ${
                    isActive 
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600' 
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className={`flex-shrink-0 w-6 h-6 ${isActive ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'}`}>
                    {item.icon}
                  </div>
                  {isOpen && (
                    <motion.span 
                      className="ml-3 font-medium"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <motion.div
            className="flex items-center px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
            variants={itemVariants}
            animate={isOpen ? 'open' : 'closed'}
          >
            <div className="w-6 h-6 text-gray-500">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </div>
            {isOpen && (
              <motion.span 
                className="ml-3 font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                Logout
              </motion.span>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;

