import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const StatsCard = ({ 
  title, 
  value, 
  icon, 
  trend = null, 
  color = 'blue',
  prefix = '',
  className = '' 
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-200'
  };
  
  const iconClasses = `w-12 h-12 rounded-xl border-2 ${colorClasses[color]} flex items-center justify-center`;
  
  return (
    <motion.div
      className={`bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-200 ${className}`}
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
          <div className="flex items-baseline space-x-2">
            {prefix && (
              <span className="text-lg font-medium text-gray-500">{prefix}</span>
            )}
            <CountUp
              start={0}
              end={value}
              duration={2}
              className="text-3xl font-bold text-gray-900"
            />
            {trend && (
              <span className={`text-sm font-medium ${
                trend > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {trend > 0 ? '+' : ''}{trend}%
              </span>
            )}
          </div>
        </div>
        <div className={iconClasses}>
          {icon}
        </div>
      </div>
      
      {/* Progress bar for visual appeal */}
      <div className="mt-4">
        <div className="w-full bg-gray-200 rounded-full h-1">
          <motion.div
            className={`h-1 rounded-full ${colorClasses[color].split(' ')[0]}`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((value / 1000) * 100, 100)}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;

