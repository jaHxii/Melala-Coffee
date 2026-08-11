# Analytics and Tracking Configuration Guide

## Overview
This document provides instructions for configuring Google Analytics 4 and other tracking systems for the Melala Coffee website.

## Analytics Components Implemented

### 1. Google Analytics 4 (GA4)
- **File**: `/src/components/Analytics/GoogleAnalytics.tsx`
- **Configuration**: `/src/lib/analytics.ts`
- **Features**:
  - Page view tracking
  - Custom event tracking
  - Enhanced ecommerce (order tracking)
  - Core Web Vitals monitoring
  - Local business goal tracking

### 2. Google My Business Integration
- **File**: `/src/components/Analytics/GoogleMyBusiness.tsx`
- **Features**:
  - Business hours interaction tracking
  - Contact information engagement
  - Menu viewing behavior
  - Phone call tracking
  - Directions/map click tracking

### 3. Core Web Vitals Monitoring
- **File**: `/src/utils/coreWebVitals.ts`
- **Metrics Tracked**:
  - Largest Contentful Paint (LCP)
  - Interaction to Next Paint (INP)
  - Cumulative Layout Shift (CLS)
  - First Contentful Paint (FCP)
  - Time to First Byte (TTFB)

## Setup Instructions

### Step 1: Create Google Analytics 4 Property
1. Go to [Google Analytics](https://analytics.google.com/)
2. Create a new GA4 property for "Melala Coffee Wesen"
3. Set up data streams for your website
4. Copy the Measurement ID (format: G-XXXXXXXXXX)

### Step 2: Environment Configuration
1. Create a `.env.local` file in your project root
2. Add your tracking IDs:
```bash
# Google Analytics 4 Tracking ID
NEXT_PUBLIC_GA_TRACKING_ID=G-XXXXXXXXXX

# Optional: Google My Business Place ID
NEXT_PUBLIC_GMB_PLACE_ID=ChIJXXXXXXXXXXXXXXXXXX

# Environment (should be 'production' for live site)
NODE_ENV=production
```

### Step 3: Verify Tracking Implementation
1. Deploy the website with the environment variables
2. Use Google Analytics Real-time reports to verify data
3. Test key conversion events:
   - Contact form submissions
   - Order form submissions
   - Phone number clicks
   - Menu interactions

## Custom Events Tracked

### Navigation Events
- `navigation_click`: When users navigate between pages
- Parameters: page_destination, click_location, business_location

### Conversion Events
- `form_submit`: Contact and order form submissions
- `contact_form_submit`: Specific contact conversions
- `order_form_submit`: Specific order conversions
- Parameters: form_type, business_location, submission_method

### Local Business Events
- `phone_call`: When users click phone numbers
- `get_directions`: When users click map/directions links
- `local_business_goal`: Various local business interactions
- Parameters: business_location, interaction_type

### Ecommerce Events
- `purchase`: Complete order transactions
- Parameters: transaction_id, value, currency, items

### Performance Events
- Core Web Vitals metrics (LCP, INP, CLS, FCP, TTFB)
- Mobile performance data
- Resource loading performance

## Google My Business Optimization

### Local SEO Events Tracked
1. **Business Hours Viewed**: When users scroll to business hours section
2. **Contact Info Viewed**: When contact information is displayed
3. **Menu Viewed**: When users engage with the menu
4. **Visit Planned**: Extended time on location page (30+ seconds)

### Implementation Details
- Uses Intersection Observer API for scroll-based tracking
- Tracks phone clicks with source attribution
- Monitors map/directions interactions
- Measures engagement depth for local intent signals

## Conversion Goals Setup

### Primary Conversions
1. **Phone Calls** (High Value)
   - Event: `phone_call`
   - Goal: Drive direct customer contact

2. **Order Submissions** (High Value)
   - Event: `order_form_submit`
   - Goal: Online order conversions

3. **Contact Form** (Medium Value)
   - Event: `contact_form_submit`
   - Goal: Lead generation

### Secondary Conversions
1. **Menu Engagement** (Low Value)
   - Event: `local_business_goal` with `menu_viewed`
   - Goal: Interest indicator

2. **Location Page Engagement** (Medium Value)
   - Event: `local_business_goal` with `visit_planned`
   - Goal: Visit intent indicator

## Performance Monitoring

### Core Web Vitals Targets
- **LCP**: < 2.5 seconds (Good)
- **INP**: < 200ms (Good)
- **CLS**: < 0.1 (Good)
- **FCP**: < 1.8 seconds (Good)
- **TTFB**: < 800ms (Good)

### Mobile Performance
- Ethiopian market focus with slower connections
- Tracks connection type and speed
- Mobile-specific performance alerts

## Development vs Production

### Development Mode
- Analytics are disabled to prevent test data pollution
- Console logging shows tracked events
- Performance metrics displayed in browser console

### Production Mode
- Full analytics tracking enabled
- Events sent to Google Analytics
- Performance data collected for optimization

## Debugging and Testing

### Browser Developer Tools
```javascript
// Check if analytics is loaded
window.gtag && console.log('GA4 loaded successfully');

// Test Core Web Vitals manually
window.checkCoreWebVitals && window.checkCoreWebVitals();

// View current performance data
performance.getEntriesByType('navigation');
```

### Google Analytics Debugger
1. Install GA Debugger browser extension
2. Enable debug mode in GA4
3. Monitor real-time events in GA4 interface

## Data Privacy and Compliance

### Ethiopian Data Regulations
- No personal data stored in analytics
- Phone numbers anonymized in tracking
- GDPR-compliant data handling

### User Consent
- Analytics only run in production with proper setup
- No tracking of personally identifiable information
- Respects user privacy preferences

## Reporting and KPIs

### Key Metrics to Monitor
1. **Conversion Rate**: Form submissions / Total visitors
2. **Phone Call Rate**: Phone clicks / Total visitors  
3. **Menu Engagement**: Menu views / Total visitors
4. **Location Intent**: Location page time / Total visitors
5. **Core Web Vitals**: Performance scores over time

### Monthly Reports
- Track business goal completions
- Monitor conversion funnel performance
- Analyze mobile vs desktop behavior
- Review Core Web Vitals trends

## Troubleshooting

### Common Issues
1. **No data in GA4**: Check tracking ID and environment variables
2. **Events not firing**: Verify analytics is enabled in production
3. **Performance issues**: Review Core Web Vitals recommendations

### Support Resources
- [Google Analytics 4 Documentation](https://support.google.com/analytics/answer/10089681)
- [Core Web Vitals Guide](https://web.dev/vitals/)
- [Next.js Analytics Setup](https://nextjs.org/docs/messages/next-script-for-ga)

## Future Enhancements

### Planned Features
1. Facebook Pixel integration for social media advertising
2. Microsoft Clarity for user behavior analysis
3. Heat mapping for menu optimization
4. A/B testing for conversion optimization

### Ethiopian Market Specific
1. Telebirr payment tracking
2. Local holiday business hours impact
3. Ethiopian coffee culture engagement metrics
4. Mobile money conversion optimization