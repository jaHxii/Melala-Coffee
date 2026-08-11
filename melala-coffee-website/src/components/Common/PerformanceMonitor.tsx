'use client';

import { useEffect } from 'react';
import { observePerformance, preloadCriticalImages, reportWebVitals } from '@/utils/performance';

interface PerformanceMonitorProps {
  criticalImages?: string[];
  enableWebVitals?: boolean;
}

const PerformanceMonitor = ({ 
  criticalImages = [], 
  enableWebVitals = true 
}: PerformanceMonitorProps) => {
  useEffect(() => {
    // Initialize performance monitoring
    observePerformance();
    
    // Preload critical images for better LCP
    if (criticalImages.length > 0) {
      preloadCriticalImages(criticalImages);
    }
    
    // Set up Web Vitals monitoring
    if (enableWebVitals && typeof window !== 'undefined') {
      // Dynamic import to avoid SSR issues and optimize bundle
      import('web-vitals').then(({ onCLS, onINP, onFCP, onLCP, onTTFB }) => {
        // Report all Core Web Vitals
        onLCP(reportWebVitals);
        onINP(reportWebVitals);
        onCLS(reportWebVitals);
        onFCP(reportWebVitals);
        onTTFB(reportWebVitals);
      }).catch((error) => {
        console.warn('Web Vitals library failed to load:', error);
      });
    }

    // Monitor resource loading performance
    const monitorResourceLoading = () => {
      if ('performance' in window && 'getEntriesByType' in performance) {
        // Monitor image loading performance
        const imageEntries = (performance.getEntriesByType('resource') as PerformanceResourceTiming[]).filter((entry) => 
          entry.name.match(/\.(jpg|jpeg|png|gif|webp|avif|svg)$/i)
        );

        if (imageEntries.length > 0) {
          const totalImageLoadTime = imageEntries.reduce((sum: number, entry) => 
            sum + (entry.responseEnd - entry.startTime), 0
          );
          const averageImageLoadTime = totalImageLoadTime / imageEntries.length;

          console.log(`📊 Image Performance: ${imageEntries.length} images loaded, average: ${averageImageLoadTime.toFixed(2)}ms`);

          // Report slow-loading images in development
          if (process.env.NODE_ENV === 'development') {
            const slowImages = imageEntries.filter((entry) => 
              (entry.responseEnd - entry.startTime) > 1000
            );
            
            if (slowImages.length > 0) {
              console.group('⚠️ Slow loading images (>1s):');
              slowImages.forEach((entry) => {
                console.log(`${entry.name}: ${(entry.responseEnd - entry.startTime).toFixed(2)}ms`);
              });
              console.groupEnd();
            }
          }
        }
      }
    };

    // Monitor after initial load
    if (document.readyState === 'complete') {
      setTimeout(monitorResourceLoading, 1000);
    } else {
      window.addEventListener('load', () => {
        setTimeout(monitorResourceLoading, 1000);
      });
    }

    // Set up performance observer for navigation timing
    if ('PerformanceObserver' in window) {
      try {
        const navObserver = new PerformanceObserver((entryList) => {
          const entries = entryList.getEntries();
          entries.forEach((entry) => {
            if (process.env.NODE_ENV === 'development') {
              console.log(`🚀 Navigation timing: ${entry.name} - ${entry.duration.toFixed(2)}ms`);
            }
          });
        });
        
        navObserver.observe({ entryTypes: ['navigation'] });
      } catch (error) {
        console.warn('Could not observe navigation timing:', error);
      }
    }

  }, [criticalImages, enableWebVitals]);

  // This component doesn't render anything visible
  return null;
};

export default PerformanceMonitor;