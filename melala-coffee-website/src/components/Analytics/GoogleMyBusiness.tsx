'use client';

import { useEffect } from 'react';
import { trackPhoneCall, trackDirections, trackLocalBusinessGoal } from '@/lib/analytics';

/**
 * Google My Business Integration Component
 * Tracks interactions that are valuable for local business SEO
 */

interface GoogleMyBusinessProps {
  businessName?: string;
  businessAddress?: string;
  businessPhone?: string;
}

export default function GoogleMyBusiness({
  businessName = "Melala Coffee Wesen",
  businessAddress = "Wesen, Addis Ababa, Ethiopia",
  businessPhone = "+251-911-123456"
}: GoogleMyBusinessProps) {

  useEffect(() => {
    // Track when business hours are checked
    const trackBusinessHoursView = () => {
      trackLocalBusinessGoal('hours_checked', {
        interaction_type: 'business_hours_viewed',
        business_name: businessName
      });
    };

    // Track when contact information is viewed
    const trackContactInfoView = () => {
      trackLocalBusinessGoal('contact_info_viewed', {
        interaction_type: 'contact_info_viewed',
        business_name: businessName
      });
    };

    // Track when menu is viewed (important for restaurants)
    const trackMenuView = () => {
      trackLocalBusinessGoal('menu_viewed', {
        interaction_type: 'menu_viewed',
        business_name: businessName,
        business_type: 'coffee_shop'
      });
    };

    // Set up intersection observers for key sections
    const observeBusinessSections = () => {
      // Business hours section
      const hoursSection = document.querySelector('[data-section="business-hours"]');
      if (hoursSection) {
        const hoursObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                trackBusinessHoursView();
                hoursObserver.disconnect();
              }
            });
          },
          { threshold: 0.5 }
        );
        hoursObserver.observe(hoursSection);
      }

      // Contact section
      const contactSection = document.querySelector('[data-section="contact-info"]');
      if (contactSection) {
        const contactObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                trackContactInfoView();
                contactObserver.disconnect();
              }
            });
          },
          { threshold: 0.5 }
        );
        contactObserver.observe(contactSection);
      }

      // Menu section
      const menuSection = document.querySelector('[data-section="menu"]');
      if (menuSection) {
        const menuObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                trackMenuView();
                menuObserver.disconnect();
              }
            });
          },
          { threshold: 0.3 }
        );
        menuObserver.observe(menuSection);
      }
    };

    // Set up click tracking for phone numbers
    const setupPhoneTracking = () => {
      const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
      phoneLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          const phoneNumber = (e.target as HTMLAnchorElement).href.replace('tel:', '');
          const section = (e.target as HTMLElement).closest('[data-section]')?.getAttribute('data-section') || 'unknown';
          trackPhoneCall(phoneNumber, section);
        });
      });
    };

    // Set up click tracking for directions/maps
    const setupDirectionsTracking = () => {
      const mapLinks = document.querySelectorAll('a[href*="maps.google.com"], a[href*="goo.gl/maps"], [data-action="get-directions"]');
      mapLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          const section = (e.target as HTMLElement).closest('[data-section]')?.getAttribute('data-section') || 'unknown';
          trackDirections(section);
        });
      });
    };

    // Initialize all tracking
    setTimeout(() => {
      observeBusinessSections();
      setupPhoneTracking();
      setupDirectionsTracking();
    }, 1000); // Wait for DOM to be ready

    // Track visit intent (when someone spends significant time on location page)
    let locationPageTimer: NodeJS.Timeout;
    if (window.location.pathname.includes('location')) {
      locationPageTimer = setTimeout(() => {
        trackLocalBusinessGoal('visit_planned', {
          interaction_type: 'extended_location_page_view',
          time_spent: 30000, // 30 seconds
          business_name: businessName
        });
      }, 30000);
    }

    return () => {
      if (locationPageTimer) {
        clearTimeout(locationPageTimer);
      }
    };
  }, [businessName, businessAddress, businessPhone]);

  return null; // This component doesn't render anything
}

/**
 * Helper function to add data attributes to elements for tracking
 */
export const addGMBDataAttributes = (elementType: string) => {
  switch (elementType) {
    case 'business-hours':
      return { 'data-section': 'business-hours' };
    case 'contact-info':
      return { 'data-section': 'contact-info' };
    case 'menu':
      return { 'data-section': 'menu' };
    case 'location':
      return { 'data-section': 'location' };
    case 'directions':
      return { 'data-action': 'get-directions' };
    default:
      return {};
  }
};