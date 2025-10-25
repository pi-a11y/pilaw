
import React from 'react';

const PlaceholderPage: React.FC<{ title: string; description?: string }> = ({ title, description }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-sm animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
      <p className="mt-4 text-gray-600">
        {description || `This is the placeholder page for the ${title} section. Functionality and specific content will be added here in a future update.`}
      </p>
      <div className="mt-8 border-t border-gray-200 pt-8 space-y-8">
         {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse flex space-x-4">
                <div className="rounded-full bg-gray-200 h-12 w-12"></div>
                <div className="flex-1 space-y-4 py-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    </div>
                </div>
            </div>
         ))}
      </div>
    </div>
  );
};

export default PlaceholderPage;
