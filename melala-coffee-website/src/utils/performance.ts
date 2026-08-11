// Performance monitoring utilities for Core Web Vitals

export interface WebVitalMetric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
}

// Core Web Vitals thresholds
export const CORE_WEB_VITALS_THRESHOLDS = {
  LCP: { good: 2500, needsImprovement: 4000 }, // Largest Contentful Paint
  INP: { good: 200, needsImprovement: 500 },   // Interaction to Next Paint (replaces FID)
  CLS: { good: 0.1, needsImprovement: 0.25 },  // Cumulative Layout Shift
  FCP: { good: 1800, needsImprovement: 3000 }, // First Contentful Paint
  TTFB: { good: 800, needsImprovement: 1800 }  // Time to First Byte
};

export function getRating(name: string, value: number): 'good' | 'needs-improvement' | 'poor' {
  const thresholds = CORE_WEB_VITALS_THRESHOLDS[name as keyof typeof CORE_WEB_VITALS_THRESHOLDS];
  
  if (!thresholds) return 'good';
  
  if (value <= thresholds.good) return 'good';
  if (value <= thresholds.needsImprovement) return 'needs-improvement';
  return 'poor';
}

export function reportWebVitals(metric: WebVitalMetric) {
  // Enhanced logging for development with performance tips
  if (process.env.NODE_ENV === 'development') {
    const emoji = metric.rating === 'good' ? '✅' : metric.rating === 'needs-improvement' ? '⚠️' : '❌';
    console.log(`${emoji} ${metric.name}: ${metric.value}ms (${metric.rating})`);
    
    // Provide optimization suggestions
    if (metric.rating !== 'good') {
      const suggestions = getPerformanceSuggestions(metric.name, metric.value);
      if (suggestions.length > 0) {
        console.group(`💡 Optimization suggestions for ${metric.name}:`);
        suggestions.forEach(suggestion => console.log(`• ${suggestion}`));
        console.groupEnd();
      }
    }
  }
  
  // In production, send to analytics service
  if (process.env.NODE_ENV === 'production') {
    // Send to Google Analytics 4
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', metric.name, {
        event_category: 'Web Vitals',
        value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
        event_label: metric.rating,
        non_interaction: true,
      });
    }
    
    // Also store in localStorage for debugging if needed
    try {
      const vitalsData = JSON.parse(localStorage.getItem('webVitals') || '[]');
      vitalsData.push({
        ...metric,
        timestamp: Date.now(),
        url: window.location.pathname
      });
      
      // Keep only last 10 measurements
      const recentVitals = vitalsData.slice(-10);
      localStorage.setItem('webVitals', JSON.stringify(recentVitals));
    } catch {
      // Silently fail if localStorage is not available
    }
  }
}

function getPerformanceSuggestions(metricName: string, value: number): string[] {
  const suggestions: string[] = [];
  
  switch (metricName) {
    case 'LCP':
      if (value > 4000) {
        suggestions.push('Optimize images with next/image and WebP format');
        suggestions.push('Reduce server response times');
        suggestions.push('Minimize render-blocking resources');
      } else if (value > 2500) {
        suggestions.push('Consider image compression and modern formats');
        suggestions.push('Implement critical resource preloading');
      }
      break;
    
    case 'INP':
      if (value > 500) {
        suggestions.push('Reduce JavaScript execution time');
        suggestions.push('Optimize event handlers and DOM manipulation');
        suggestions.push('Consider code splitting for large bundles');
      } else if (value > 200) {
        suggestions.push('Debounce frequent user interactions');
        suggestions.push('Use React.memo() to prevent unnecessary re-renders');
      }
      break;
    
    case 'CLS':
      if (value > 0.25) {
        suggestions.push('Specify dimensions for images and videos');
        suggestions.push('Avoid inserting content above existing content');
        suggestions.push('Use CSS containment for dynamic content');
      } else if (value > 0.1) {
        suggestions.push('Reserve space for ads and dynamic content');
        suggestions.push('Ensure proper font loading strategies');
      }
      break;
    
    case 'FCP':
      if (value > 3000) {
        suggestions.push('Reduce server response times');
        suggestions.push('Minimize render-blocking CSS');
        suggestions.push('Optimize web fonts loading');
      }
      break;
    
    case 'TTFB':
      if (value > 1800) {
        suggestions.push('Optimize server processing time');
        suggestions.push('Use a CDN for static assets');
        suggestions.push('Enable server-side caching');
      }
      break;
  }
  
  return suggestions;
}

// Image loading performance utilities
export function preloadImage(src: string, priority: 'high' | 'low' = 'low'): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    
    // Set fetchpriority if supported
    if ('fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority: string }).fetchPriority = priority;
    }
    
    img.src = src;
  });
}

export function preloadCriticalImages(images: string[]): void {
  if (typeof window === 'undefined') return;
  
  // Use requestIdleCallback to preload during idle time
  const preload = () => {
    images.forEach(async (src) => {
      try {
        await preloadImage(src, 'high');
      } catch (error) {
        console.warn(`Failed to preload image: ${src}`, error);
      }
    });
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(preload, { timeout: 2000 });
  } else {
    // Fallback for browsers without requestIdleCallback
    setTimeout(preload, 1);
  }
}

// Check if images are properly optimized
export function checkImageOptimization(): void {
  if (typeof window === 'undefined' || process.env.NODE_ENV !== 'development') return;
  
  const images = document.querySelectorAll('img');
  const issues: string[] = [];
  
  images.forEach((img, index) => {
    // Check for missing alt text
    if (!img.alt && !img.getAttribute('aria-hidden')) {
      issues.push(`Image ${index + 1}: Missing alt text`);
    }
    
    // Check for oversized images
    const naturalWidth = img.naturalWidth;
    const displayWidth = img.clientWidth;
    if (naturalWidth > displayWidth * 2) {
      issues.push(`Image ${index + 1}: Oversized (${naturalWidth}px served for ${displayWidth}px display)`);
    }
    
    // Check for missing loading attribute
    if (!img.getAttribute('loading') && img.getBoundingClientRect().top > window.innerHeight) {
      issues.push(`Image ${index + 1}: Below fold but missing loading="lazy"`);
    }
  });
  
  if (issues.length > 0) {
    console.group('🖼️ Image Optimization Issues');
    issues.forEach(issue => console.warn(issue));
    console.groupEnd();
  } else {
    console.log('✅ All images are properly optimized');
  }
}

// Performance observer for monitoring
export function observePerformance(): void {
  if (typeof window === 'undefined') return;
  
  // Observe LCP
  if ('PerformanceObserver' in window) {
    try {
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lcpEntry = entries[entries.length - 1];
        
        const metric: WebVitalMetric = {
          name: 'LCP',
          value: lcpEntry.startTime,
          rating: getRating('LCP', lcpEntry.startTime),
          delta: lcpEntry.startTime
        };
        
        reportWebVitals(metric);
      });
      
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (error) {
      console.warn('Could not observe LCP:', error);
    }
  }
  
  // Check image optimization when page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkImageOptimization);
  } else {
    checkImageOptimization();
  }
}

const performanceUtils = {
  reportWebVitals,
  preloadImage,
  preloadCriticalImages,
  checkImageOptimization,
  observePerformance,
  getRating,
  CORE_WEB_VITALS_THRESHOLDS
};

export default performanceUtils;