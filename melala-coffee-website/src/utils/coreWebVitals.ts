'use client';

// Core Web Vitals monitoring and optimization utilities

export interface CoreWebVitalTarget {
  good: number;
  needsImprovement: number;
  poor: number;
}

// Updated Core Web Vitals thresholds for 2024
export const CORE_WEB_VITALS_TARGETS = {
  LCP: { good: 2500, needsImprovement: 4000, poor: Infinity }, // Largest Contentful Paint (ms)
  INP: { good: 200, needsImprovement: 500, poor: Infinity },   // Interaction to Next Paint (ms)
  CLS: { good: 0.1, needsImprovement: 0.25, poor: Infinity },  // Cumulative Layout Shift
  FCP: { good: 1800, needsImprovement: 3000, poor: Infinity }, // First Contentful Paint (ms)
  TTFB: { good: 800, needsImprovement: 1800, poor: Infinity }  // Time to First Byte (ms)
};

export type WebVitalName = keyof typeof CORE_WEB_VITALS_TARGETS;
export type WebVitalRating = 'good' | 'needs-improvement' | 'poor';

export interface WebVitalScore {
  name: WebVitalName;
  value: number;
  rating: WebVitalRating;
  target: CoreWebVitalTarget;
  timestamp: number;
  url: string;
}

// Determine rating based on Core Web Vitals thresholds
export function getWebVitalRating(name: WebVitalName, value: number): WebVitalRating {
  const target = CORE_WEB_VITALS_TARGETS[name];
  
  if (value <= target.good) return 'good';
  if (value <= target.needsImprovement) return 'needs-improvement';
  return 'poor';
}

// Performance optimization checker
export class CoreWebVitalsChecker {
  private scores: WebVitalScore[] = [];
  
  constructor() {
    this.initializeChecking();
  }

  private initializeChecking() {
    if (typeof window === 'undefined') return;

    // Check if we're meeting Core Web Vitals targets
    this.checkPageLoadPerformance();
    
    // Monitor ongoing performance
    this.setupPerformanceObservers();
  }

  private checkPageLoadPerformance() {
    if (typeof window === 'undefined' || !('performance' in window)) return;

    // Check navigation timing
    const navigationTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    if (navigationTiming) {
      // Calculate TTFB
      const ttfb = navigationTiming.responseStart - navigationTiming.requestStart;
      this.recordScore('TTFB', ttfb);
      
      // Calculate FCP (if available)
      const paintEntries = performance.getEntriesByType('paint');
      const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint');
      if (fcpEntry) {
        this.recordScore('FCP', fcpEntry.startTime);
      }
    }
  }

  private setupPerformanceObservers() {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;

    // Observe LCP
    try {
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lcpEntry = entries[entries.length - 1];
        this.recordScore('LCP', lcpEntry.startTime);
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (error) {
      console.warn('Could not observe LCP:', error);
    }

    // Observe layout shifts for CLS
    let clsValue = 0;
    const clsEntries: PerformanceEntry[] = [];

    try {
      const clsObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          const layoutShift = entry as PerformanceEntry & { hadRecentInput: boolean; value: number };
          if (!layoutShift.hadRecentInput) {
            clsValue += layoutShift.value;
            clsEntries.push(entry);
          }
        }
        this.recordScore('CLS', clsValue);
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (error) {
      console.warn('Could not observe CLS:', error);
    }
  }

  recordScore(name: WebVitalName, value: number) {
    const rating = getWebVitalRating(name, value);
    const target = CORE_WEB_VITALS_TARGETS[name];
    
    const score: WebVitalScore = {
      name,
      value,
      rating,
      target,
      timestamp: Date.now(),
      url: window.location.pathname
    };

    this.scores.push(score);
    
    // Log in development
    if (process.env.NODE_ENV === 'development') {
      this.logScore(score);
    }
    
    // Send to analytics in production
    if (process.env.NODE_ENV === 'production') {
      this.reportToAnalytics(score);
    }
  }

  private logScore(score: WebVitalScore) {
    const emoji = score.rating === 'good' ? '✅' : score.rating === 'needs-improvement' ? '⚠️' : '❌';
    const unit = score.name === 'CLS' ? '' : 'ms';
    
    console.log(`${emoji} ${score.name}: ${score.value.toFixed(2)}${unit} (${score.rating})`);
    
    if (score.rating !== 'good') {
      this.logOptimizationTips(score);
    }
  }

  private logOptimizationTips(score: WebVitalScore) {
    const tips = this.getOptimizationTips(score.name, score.value);
    if (tips.length > 0) {
      console.group(`💡 Tips to improve ${score.name}:`);
      tips.forEach(tip => console.log(`• ${tip}`));
      console.groupEnd();
    }
  }

  private getOptimizationTips(name: WebVitalName, value: number): string[] {
    const tips: string[] = [];
    
    switch (name) {
      case 'LCP':
        if (value > 4000) {
          tips.push('Optimize hero image with next/image and priority loading');
          tips.push('Consider using AVIF/WebP formats for better compression');
          tips.push('Implement resource hints (preload, prefetch)');
          tips.push('Optimize server response time');
        } else if (value > 2500) {
          tips.push('Compress hero images further');
          tips.push('Consider lazy loading non-critical images');
        }
        break;
        
      case 'INP':
        if (value > 500) {
          tips.push('Reduce JavaScript bundle size');
          tips.push('Debounce user interactions');
          tips.push('Optimize React re-renders with React.memo()');
        } else if (value > 200) {
          tips.push('Profile JavaScript execution time');
          tips.push('Consider code splitting');
        }
        break;
        
      case 'CLS':
        if (value > 0.25) {
          tips.push('Set explicit dimensions for images');
          tips.push('Reserve space for dynamic content');
          tips.push('Use font-display: swap for web fonts');
        } else if (value > 0.1) {
          tips.push('Avoid inserting content above existing content');
          tips.push('Use CSS transforms instead of changing layout properties');
        }
        break;
        
      case 'FCP':
        if (value > 3000) {
          tips.push('Reduce render-blocking CSS');
          tips.push('Optimize critical rendering path');
          tips.push('Minimize server response time');
        }
        break;
        
      case 'TTFB':
        if (value > 1800) {
          tips.push('Optimize server processing time');
          tips.push('Use CDN for static assets');
          tips.push('Enable server-side caching');
        }
        break;
    }
    
    return tips;
  }

  private reportToAnalytics(score: WebVitalScore) {
    // Import trackEvent dynamically to avoid circular imports
    import('@/lib/analytics').then(({ trackEvent }) => {
      trackEvent(score.name, 'Core Web Vitals', score.rating, Math.round(score.name === 'CLS' ? score.value * 1000 : score.value), {
        metric_rating: score.rating,
        business_location: 'Wesen, Addis Ababa',
        page_type: 'coffee_shop_website',
        performance_target_met: score.rating === 'good'
      });
    }).catch(error => {
      console.warn('Failed to report analytics:', error);
    });
  }

  getScores(): WebVitalScore[] {
    return [...this.scores];
  }

  getLatestScore(name: WebVitalName): WebVitalScore | undefined {
    return this.scores
      .filter(score => score.name === name)
      .sort((a, b) => b.timestamp - a.timestamp)[0];
  }

  getScoreSummary(): Record<WebVitalName, WebVitalScore | undefined> {
    return {
      LCP: this.getLatestScore('LCP'),
      INP: this.getLatestScore('INP'),
      CLS: this.getLatestScore('CLS'),
      FCP: this.getLatestScore('FCP'),
      TTFB: this.getLatestScore('TTFB'),
    };
  }

  // Check if all Core Web Vitals meet 'good' thresholds
  areTargetsMet(): boolean {
    const summary = this.getScoreSummary();
    const coreVitals: WebVitalName[] = ['LCP', 'INP', 'CLS'];
    
    return coreVitals.every(vital => {
      const score = summary[vital];
      return score && score.rating === 'good';
    });
  }
}

// Global instance
let coreWebVitalsChecker: CoreWebVitalsChecker | null = null;

export function getCoreWebVitalsChecker(): CoreWebVitalsChecker {
  if (typeof window !== 'undefined' && !coreWebVitalsChecker) {
    coreWebVitalsChecker = new CoreWebVitalsChecker();
  }
  return coreWebVitalsChecker!;
}

// Helper function for manual performance checking
export function checkCoreWebVitalsTargets() {
  if (typeof window === 'undefined') return;
  
  const checker = getCoreWebVitalsChecker();
  const summary = checker.getScoreSummary();
  const targetsMet = checker.areTargetsMet();
  
  console.group('📊 Core Web Vitals Report');
  console.log(`Overall: ${targetsMet ? '✅ All targets met!' : '⚠️ Some targets need improvement'}`);
  
  Object.entries(summary).forEach(([name, score]) => {
    if (score) {
      const emoji = score.rating === 'good' ? '✅' : score.rating === 'needs-improvement' ? '⚠️' : '❌';
      const unit = name === 'CLS' ? '' : 'ms';
      console.log(`${emoji} ${name}: ${score.value.toFixed(2)}${unit} (${score.rating})`);
    } else {
      console.log(`⭕ ${name}: Not measured yet`);
    }
  });
  
  console.groupEnd();
  
  return { summary, targetsMet };
}

// Development helper to check performance on demand
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  (window as Window & { checkCoreWebVitals?: typeof checkCoreWebVitalsTargets }).checkCoreWebVitals = checkCoreWebVitalsTargets;
}