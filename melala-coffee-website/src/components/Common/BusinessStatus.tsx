'use client';

import React, { useState, useEffect } from 'react';
import { getCurrentStatus } from '@/data/businessInfo';

interface BusinessStatusProps {
  variant?: 'default' | 'compact' | 'badge';
  className?: string;
  showNextChange?: boolean;
  updateInterval?: number; // in milliseconds, default 60000 (1 minute)
}

export default function BusinessStatus({ 
  variant = 'default',
  className = "",
  showNextChange = true,
  updateInterval = 60000
}: BusinessStatusProps) {
  const [statusData, setStatusData] = useState(() => getCurrentStatus());

  useEffect(() => {
    // Update status immediately
    setStatusData(getCurrentStatus());

    // Set up interval to update status periodically
    const interval = setInterval(() => {
      setStatusData(getCurrentStatus());
    }, updateInterval);

    return () => clearInterval(interval);
  }, [updateInterval]);

  const { isOpen, status, nextChange } = statusData;

  if (variant === 'badge') {
    return (
      <span 
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
          isOpen 
            ? 'bg-green-100 text-green-800 border border-green-200' 
            : 'bg-red-100 text-red-800 border border-red-200'
        } ${className}`}
      >
        <div 
          className={`w-2 h-2 rounded-full ${
            isOpen ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
        {status}
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 text-sm ${className}`}>
        <div 
          className={`w-2 h-2 rounded-full ${
            isOpen ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
        <span className={`font-medium ${isOpen ? 'text-green-700' : 'text-red-700'}`}>
          {status}
        </span>
        {showNextChange && nextChange && (
          <span className="text-gray-600 text-xs">
            • {nextChange}
          </span>
        )}
      </div>
    );
  }

  // Default variant
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div 
        className={`w-3 h-3 rounded-full ${
          isOpen ? 'bg-green-500' : 'bg-red-500'
        } shadow-sm`}
      />
      <div>
        <span className={`font-semibold ${isOpen ? 'text-green-700' : 'text-red-700'}`}>
          {status}
        </span>
        {showNextChange && nextChange && (
          <div className="text-sm text-gray-600">
            {nextChange}
          </div>
        )}
      </div>
    </div>
  );
}