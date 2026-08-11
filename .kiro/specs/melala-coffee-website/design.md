# Design Document

## Overview

The Melala Coffee website will be a modern, culturally authentic, and mobile-first digital experience that celebrates Ethiopian coffee heritage while serving the practical needs of customers in Wesen, Addis Ababa. The design emphasizes warmth, authenticity, and accessibility, reflecting the café's role as a community gathering place rooted in traditional coffee culture.

## Architecture

### Technical Stack
- **Frontend Framework**: React.js with Next.js for SEO optimization and server-side rendering
- **Styling**: Tailwind CSS with custom Ethiopian-inspired color palette and typography
- **Image Optimization**: Next.js Image component with WebP format support
- **Maps Integration**: Google Maps Embed API for location display
- **Forms**: React Hook Form with validation and spam protection
- **Analytics**: Google Analytics 4 for performance tracking
- **Hosting**: Vercel or Netlify for optimal performance and global CDN
- **Domain**: Custom domain with SSL certificate

### Site Structure
```
├── pages/
│   ├── index.js (Homepage)
│   ├── menu.js (Menu Page)
│   ├── about.js (About Us)
│   ├── location.js (Location & Contact)
│   ├── order.js (Order Ahead)
│   └── events.js (Events & Community)
├── components/
│   ├── Layout/
│   ├── Hero/
│   ├── Menu/
│   ├── Contact/
│   └── Common/
└── styles/
    ├── globals.css
    └── components/
```

## Components and Interfaces

### Header Component
**Purpose**: Navigation and brand identity
- **Logo Area**: Melala Coffee wordmark with Ethiopian coffee bean icon
- **Navigation Menu**: Responsive hamburger menu for mobile, horizontal for desktop
- **Language Toggle**: English/Amharic switcher (future enhancement)
- **Contact Info**: Phone number and "Order Now" CTA prominently displayed

**Mobile Behavior**: Collapsible hamburger menu with full-screen overlay

### Hero Section Component
**Purpose**: Immediate impact and core messaging
- **Background**: Full-width, high-quality image of Ethiopian coffee ceremony
- **Overlay**: Semi-transparent dark overlay for text readability
- **Content Structure**:
  - H1: "Melala Coffee Wesen" (English) with Amharic subtitle
  - Tagline: "Authentic Ethiopian Coffee in the Heart of Wesen"
  - Dual CTAs: "View Our Menu" (primary) and "Find Us" (secondary)
- **Responsive Design**: Image adapts to screen size, text scales appropriately

### Quick Info Bar Component
**Purpose**: Essential business information at-a-glance
- **Layout**: Three-column grid on desktop, stacked on mobile
- **Elements**:
  - Location icon + "Wesen, Addis Ababa" (links to location page)
  - Phone icon + "091 160 91 57" (tap-to-call enabled)
  - Clock icon + "Open Daily 7 AM – 10 PM" with dynamic status badge
- **Dynamic Status**: JavaScript-based "Open Now" indicator based on current time

### Menu Display Component
**Purpose**: Comprehensive, scannable menu presentation
- **Category Tabs**: Horizontal scrolling tabs on mobile, fixed navigation on desktop
- **Item Layout**: 
  - Item name (large, readable font)
  - Price (Ethiopian Birr symbol + amount)
  - Description (smaller text, 2-line max)
  - Optional image thumbnail
- **Filtering**: Category-based filtering with smooth transitions
- **Accessibility**: Proper heading hierarchy, alt text for food images

### Contact Form Component
**Purpose**: Customer inquiry and order placement
- **Fields**: Name, email, phone, message type (inquiry/order/event), message
- **Validation**: Real-time validation with clear error messages
- **Security**: reCAPTCHA integration and honeypot spam protection
- **Confirmation**: Success message with response time expectation

### Map Integration Component
**Purpose**: Location visualization and navigation
- **Implementation**: Google Maps Embed with custom styling
- **Markers**: Business location pin with custom Melala Coffee icon
- **Interaction**: Click to open in Google Maps app, directions functionality
- **Fallback**: Static map image if JavaScript disabled

## Data Models

### Business Information Model
```javascript
const businessInfo = {
  name: {
    english: "Melala Coffee Wesen",
    amharic: "ሜላላ ቡና ወሰን"
  },
  address: {
    street: "Ararat-Kara Road",
    area: "Wesen Area", 
    subcity: "Yeka Sub-City",
    city: "Addis Ababa",
    country: "Ethiopia",
    coordinates: "2RHP+VCW"
  },
  contact: {
    phone: "+251 911 60 91 57",
    displayPhone: "091 160 91 57",
    email: "info@melalacoffee.com", // placeholder
    social: {
      facebook: "Melala Cafe and Restaurant",
      instagram: "", // to be added
      telegram: "", // to be added
      tiktok: "" // to be added
    }
  },
  hours: {
    monday: { open: "07:00", close: "22:00" },
    tuesday: { open: "07:00", close: "22:00" },
    wednesday: { open: "07:00", close: "22:00" },
    thursday: { open: "07:00", close: "22:00" },
    friday: { open: "07:00", close: "22:00" },
    saturday: { open: "07:00", close: "22:00" },
    sunday: { open: "07:00", close: "22:00" }
  }
}
```

### Menu Item Model
```javascript
const menuItem = {
  id: String,
  name: String,
  description: String,
  price: {
    amount: Number,
    currency: "ETB"
  },
  category: String, // "coffee", "not-coffee", "snacks", "meals", "retail"
  dietary: Array, // ["vegan", "dairy-free", "gluten-free"]
  image: {
    src: String,
    alt: String
  },
  featured: Boolean,
  available: Boolean
}
```

### Team Member Model
```javascript
const teamMember = {
  name: String,
  role: String,
  bio: String,
  specialty: String,
  image: {
    src: String,
    alt: String
  },
  yearsExperience: Number
}
```

## Error Handling

### Network Errors
- **Contact Form Failures**: Display user-friendly message, allow retry
- **Map Loading Issues**: Provide fallback static image and address text
- **Image Loading**: Implement progressive loading with placeholder images

### Form Validation
- **Client-Side**: Real-time validation with inline error messages
- **Server-Side**: Backend validation with comprehensive error responses
- **User Experience**: Clear, actionable error messages in plain language

### Accessibility Errors
- **Screen Reader Support**: ARIA labels for complex interactions
- **Keyboard Navigation**: Focus management and skip links
- **Color Contrast**: Minimum WCAG AA compliance for all text

## Testing Strategy

### Performance Testing
- **Core Web Vitals**: Target LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Mobile Performance**: Lighthouse score > 90 for Performance
- **Image Optimization**: WebP format with fallbacks, lazy loading
- **Bundle Analysis**: Code splitting and tree shaking optimization

### Functional Testing
- **Cross-Browser**: Chrome, Firefox, Safari, Edge compatibility
- **Mobile Devices**: iOS Safari, Android Chrome testing
- **Form Functionality**: Contact form submission and validation
- **Navigation**: All internal and external links working
- **Responsive Breakpoints**: 320px, 768px, 1024px, 1440px testing

### SEO Testing
- **Meta Tags**: Proper title, description, and Open Graph tags
- **Structured Data**: Business schema markup validation
- **Local SEO**: Google My Business integration verification
- **Content Quality**: Keyword density and readability analysis

### Accessibility Testing
- **Screen Reader**: NVDA/JAWS compatibility testing
- **Keyboard Navigation**: Tab order and focus management
- **Color Contrast**: WCAG AA compliance verification
- **Alternative Text**: All images have descriptive alt attributes

### User Experience Testing
- **Task Completion**: Menu browsing, location finding, contact form submission
- **Information Architecture**: Intuitive navigation and content organization
- **Mobile Usability**: Touch target sizes, scroll behavior, tap interactions
- **Cultural Authenticity**: Ethiopian coffee terminology and cultural elements accuracy

## Visual Design System

### Color Palette
```css
:root {
  --primary-brown: #4B3621;
  --secondary-cream: #F5E6D3;
  --accent-green: #009A44;
  --accent-gold: #FCDD09;
  --background: #FEFEFE;
  --text-dark: #2C2C2C;
  --text-light: #666666;
}
```

### Typography Scale
```css
/* Headings */
.heading-xl { font-size: 3rem; font-weight: 700; } /* Hero title */
.heading-lg { font-size: 2.25rem; font-weight: 600; } /* Page titles */
.heading-md { font-size: 1.875rem; font-weight: 600; } /* Section headers */
.heading-sm { font-size: 1.5rem; font-weight: 500; } /* Subsections */

/* Body text */
.text-lg { font-size: 1.125rem; } /* Lead paragraphs */
.text-base { font-size: 1rem; } /* Regular text */
.text-sm { font-size: 0.875rem; } /* Small text, captions */
```

### Spacing System
- Base unit: 4px (0.25rem)
- Scale: 4px, 8px, 16px, 24px, 32px, 48px, 64px, 96px
- Consistent application across components for visual harmony

### Component Specifications

#### Button Styles
```css
.btn-primary {
  background: var(--primary-brown);
  color: white;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-secondary {
  background: transparent;
  color: var(--primary-brown);
  border: 2px solid var(--primary-brown);
  padding: 10px 22px;
  border-radius: 6px;
}
```

#### Card Components
- **Menu Item Cards**: 
  - White background with subtle shadow
  - 8px border radius
  - 16px internal padding
  - Hover effect with gentle lift
  
- **Feature Cards**: 
  - Image at top (16:9 ratio)
  - Title, description, and CTA
  - Consistent heights using flexbox

## Responsive Design Strategy

### Breakpoint System
- **Mobile**: 320px - 767px (primary focus)
- **Tablet**: 768px - 1023px  
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

### Mobile-First Approach
1. Design and develop mobile experience first
2. Progressive enhancement for larger screens
3. Touch-friendly interface elements (minimum 44px touch targets)
4. Optimized image sizes for different screen densities

### Layout Adaptations
- **Navigation**: Hamburger menu on mobile, horizontal on desktop
- **Menu Display**: Single column on mobile, grid layout on desktop
- **Contact Information**: Stacked layout on mobile, side-by-side on desktop
- **Images**: Full-width on mobile, constrained with proper aspect ratios on desktop

This design framework ensures the Melala Coffee website will be culturally authentic, technically robust, and optimized for the Ethiopian market while meeting international web standards.