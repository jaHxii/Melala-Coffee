// Business Information Types
export interface BusinessName {
  english: string;
  amharic: string;
}

export interface Address {
  street: string;
  area: string;
  subcity: string;
  city: string;
  country: string;
  coordinates: string;
  full: string;
}

export interface Contact {
  phone: string;
  displayPhone: string;
  email: string;
  social: {
    facebook: string;
    instagram: string;
    telegram: string;
    tiktok: string;
  };
}

export interface Hours {
  [key: string]: {
    open: string;
    close: string;
    closed?: boolean;
  };
}

export interface BusinessDescription {
  tagline: string;
  mission: string;
  story: string;
}

export interface BusinessInfo {
  name: BusinessName;
  address: Address;
  contact: Contact;
  hours: Hours;
  description: BusinessDescription;
}

// Menu Item Types
export interface MenuItemPrice {
  amount: number;
  currency: "ETB";
}

export interface MenuItemImage {
  src: string;
  alt: string;
}

export type DietaryRestriction = "vegan" | "dairy-free" | "gluten-free";
export type MenuCategory = "coffee" | "not-coffee" | "snacks" | "meals" | "retail";

export interface MenuItem {
  id: string;
  name: string;
  nameAmharic?: string;
  description: string;
  price: MenuItemPrice;
  category: MenuCategory;
  dietary: DietaryRestriction[];
  image?: MenuItemImage;
  featured?: boolean;
  available: boolean;
}

// Team Member Types
export interface TeamMemberImage {
  src: string;
  alt: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  specialty: string;
  image: TeamMemberImage;
  yearsExperience: number;
}

// Extended Team Member with Ethiopian localization
export interface ExtendedTeamMember extends TeamMember {
  nameAmharic?: string;
  roleAmharic?: string;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  messageType: "inquiry" | "order" | "event";
  message: string;
}

export interface OrderFormData {
  name: string;
  phone: string;
  pickupTime: string;
  orderDetails: string;
  specialInstructions?: string;
}

// Component Props Types
export interface ButtonProps {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

// Status Types
export interface BusinessStatus {
  isOpen: boolean;
  status: string;
  nextChange?: string;
}

// Validation Types
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}

// Business Hours Types
export interface DayHours {
  open: string;
  close: string;
  closed?: boolean;
}

export interface WeeklyHours extends Hours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

// Location Types
export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface LocationData extends Address {
  coordinates: string;
  mapCoordinates?: Coordinates;
  landmarks?: string[];
}

// Menu Category Types
export interface MenuCategoryInfo {
  id: MenuCategory;
  name: string;
  description: string;
  order: number;
}

// SEO Meta Types
export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  openGraph?: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
  };
}