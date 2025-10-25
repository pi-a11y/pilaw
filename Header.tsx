
import React from 'react';
import { SearchIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between h-16 bg-white border-b border-gray-200 px-4 md:px-8">
      <div className="flex items-center">
        <div className="relative">
          <SearchIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 w-64 bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
          />
        </div>
      </div>
      <div className="flex items-center">
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          PL
        </div>
      </div>
    </header>
  );
};

export default Header;
