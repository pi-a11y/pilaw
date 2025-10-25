
import React from 'react';
import type { Stat } from '../types';

const StatCard: React.FC<{ stat: Stat }> = ({ stat }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm flex items-center">
      <div className={`p-3 rounded-full mr-4 ${stat.color}`}>
        {React.cloneElement(stat.icon as React.ReactElement, { className: 'w-6 h-6 text-white' })}
      </div>
      <div>
        <p className="text-sm text-gray-500">{stat.label}</p>
        <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
      </div>
    </div>
  );
};

export default StatCard;
