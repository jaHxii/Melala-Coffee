'use client';

import React from 'react';
import { formatBusinessHours, getCurrentStatus } from '@/data/businessInfo';

interface BusinessHoursProps {
  showStatus?: boolean;
  showTitle?: boolean;
  className?: string;
  compact?: boolean;
}

export default function BusinessHours({ 
  showStatus = true, 
  showTitle = true, 
  className = "",
  compact = false 
}: BusinessHoursProps) {
  const formattedHours = formatBusinessHours();
  const { isOpen, status, nextChange } = getCurrentStatus();

  if (compact) {
    return (
      <div className={`text-sm ${className}`}>
        {showStatus && (
          <div className="flex items-center gap-2 mb-2">
            <div 
              className={`w-2 h-2 rounded-full ${
                isOpen ? 'bg-green-500' : 'bg-red-500'
              }`}
            />
            <span className={`font-medium ${isOpen ? 'text-green-700' : 'text-red-700'}`}>
              {status}
            </span>
            {nextChange && (
              <span className="text-gray-600 text-xs">
                • {nextChange}
              </span>
            )}
          </div>
        )}
        <div className="text-gray-700">
          <span className="font-medium">Daily:</span> 7:00 AM - 10:00 PM
        </div>
      </div>
    );
  }

  return (
    <div className={className} data-section="business-hours">
      {showTitle && (
        <h3 className="text-lg font-semibold mb-3 text-gray-900">
          Operating Hours
        </h3>
      )}
      
      {showStatus && (
        <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
          <div 
            className={`w-3 h-3 rounded-full ${
              isOpen ? 'bg-green-500' : 'bg-red-500'
            }`}
          />
          <div>
            <span className={`font-semibold ${isOpen ? 'text-green-700' : 'text-red-700'}`}>
              {status}
            </span>
            {nextChange && (
              <div className="text-sm text-gray-600 mt-1">
                {nextChange}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="space-y-2">
        {formattedHours.map(({ day, hours, isToday }) => (
          <div 
            key={day}
            className={`flex justify-between items-center py-2 px-3 rounded ${
              isToday 
                ? 'bg-primary-brown/10 border-l-4 border-primary-brown' 
                : 'hover:bg-gray-50'
            }`}
          >
            <span className={`${isToday ? 'font-semibold text-primary-brown' : 'text-gray-700'}`}>
              {day}
              {isToday && <span className="text-xs ml-2 text-primary-brown">(Today)</span>}
            </span>
            <span className={`${isToday ? 'font-semibold text-primary-brown' : 'text-gray-600'}`}>
              {hours}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
        <p className="text-sm text-amber-800">
          <strong>Note:</strong> Hours may vary during holidays. 
          Please call ahead during Ethiopian holidays or special occasions.
        </p>
      </div>
    </div>
  );
}