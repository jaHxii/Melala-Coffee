/**
 * Google Analytics 4 Configuration and Event Tracking
 */

// GA4 Configuration
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_TRACKING_ID || 'G-XXXXXXXXXX';

// Check if GA is enabled (in production with valid tracking ID)
export const isGAEnabled = () => {
  return typeof window !== 'undefined' && 
         GA_TRACKING_ID && 
         GA_TRACKING_ID !== 'G-XXXXXXXXXX' &&
         process.env.NODE_ENV === 'production';
};

// Initialize GA4
export const initGA = () => {
  if (!isGAEnabled()) return;

  // Load gtag script
  const script1 = document.createElement('script');
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  script1.async = true;
  document.head.appendChild(script1);

  // Initialize gtag
  const script2 = document.createElement('script');
  script2.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_TRACKING_ID}', {
      page_title: document.title,
      page_location: window.location.href,
      custom_map: {
        'custom_parameter_1': 'business_location'
      }
    });
  `;
  document.head.appendChild(script2);

  // Set global gtag function
  window.gtag = window.gtag || function(...args: unknown[]) {
    (window.dataLayer = window.dataLayer || []).push(args);
  };
};

// Track page views
export const trackPageView = (url: string, title?: string) => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('config', GA_TRACKING_ID, {
    page_title: title || document.title,
    page_location: url,
  });
};

// Track custom events
export const trackEvent = (
  action: string, 
  category: string = 'engagement',
  label?: string,
  value?: number,
  custom_parameters?: Record<string, unknown>
) => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
    custom_map: {
      business_location: 'Wesen, Addis Ababa',
      cafe_type: 'Ethiopian Coffee Shop',
      ...custom_parameters
    }
  });
};

// Enhanced ecommerce events for order tracking
interface PurchaseItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: { amount: number };
}

export const trackPurchase = (transactionId: string, items: PurchaseItem[], totalValue: number) => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'purchase', {
    transaction_id: transactionId,
    value: totalValue,
    currency: 'ETB',
    items: items.map(item => ({
      item_id: item.id,
      item_name: item.name,
      item_category: item.category,
      quantity: item.quantity,
      price: item.price.amount
    }))
  });
};

// Track form submissions (conversions)
export const trackFormSubmission = (
  formType: 'contact' | 'order' | 'newsletter',
  formData?: Record<string, unknown>
) => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  // Track as conversion event
  window.gtag('event', 'form_submit', {
    event_category: 'conversion',
    event_label: formType,
    custom_parameters: {
      form_type: formType,
      business_location: 'Wesen, Addis Ababa',
      submission_method: 'website_form',
      ...formData
    }
  });

  // Track specific conversion goals
  if (formType === 'contact') {
    window.gtag('event', 'contact_form_submit', {
      event_category: 'lead_generation',
      value: 1
    });
  } else if (formType === 'order') {
    window.gtag('event', 'order_form_submit', {
      event_category: 'ecommerce',
      value: formData?.totalValue || 0,
      currency: 'ETB'
    });
  }
};

// Track phone call clicks
export const trackPhoneCall = (phoneNumber: string, location: string = 'unknown') => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'phone_call', {
    event_category: 'contact',
    event_label: `${phoneNumber} from ${location}`,
    custom_parameters: {
      phone_number: phoneNumber,
      call_location: location,
      business_location: 'Wesen, Addis Ababa'
    }
  });
};

// Track directions/map clicks
export const trackDirections = (source: string = 'unknown') => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'get_directions', {
    event_category: 'navigation',
    event_label: source,
    custom_parameters: {
      direction_source: source,
      business_location: 'Wesen, Addis Ababa'
    }
  });
};

// Track menu interactions
export const trackMenuInteraction = (action: string, itemName?: string, category?: string) => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'menu_interaction', {
    event_category: 'menu',
    event_label: `${action}${itemName ? ` - ${itemName}` : ''}`,
    custom_parameters: {
      menu_action: action,
      item_name: itemName,
      menu_category: category,
      business_location: 'Wesen, Addis Ababa'
    }
  });
};

// Track social media clicks
export const trackSocialClick = (platform: string, location: string = 'unknown') => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'social_click', {
    event_category: 'social_media',
    event_label: `${platform} from ${location}`,
    custom_parameters: {
      social_platform: platform,
      click_location: location,
      business_location: 'Wesen, Addis Ababa'
    }
  });
};

// Track file downloads (menu PDFs, etc.)
export const trackDownload = (fileName: string, fileType: string) => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'file_download', {
    event_category: 'download',
    event_label: fileName,
    custom_parameters: {
      file_name: fileName,
      file_type: fileType,
      business_location: 'Wesen, Addis Ababa'
    }
  });
};

// Enhanced conversion tracking for local business
export const trackLocalBusinessGoal = (
  goalType: 'visit_planned' | 'menu_viewed' | 'contact_info_viewed' | 'hours_checked',
  details?: Record<string, unknown>
) => {
  if (!isGAEnabled() || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'local_business_goal', {
    event_category: 'local_seo',
    event_label: goalType,
    custom_parameters: {
      goal_type: goalType,
      business_location: 'Wesen, Addis Ababa',
      cafe_type: 'Ethiopian Coffee Shop',
      ...details
    }
  });
};

// Declare gtag function for TypeScript
declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}