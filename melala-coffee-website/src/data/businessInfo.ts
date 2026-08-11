import { BusinessInfo, WeeklyHours, MenuCategoryInfo, Coordinates, MenuItem, ExtendedTeamMember } from '../types';

// Business hours data
export const businessHours: WeeklyHours = {
  monday: { open: "07:00", close: "22:00" },
  tuesday: { open: "07:00", close: "22:00" },
  wednesday: { open: "07:00", close: "22:00" },
  thursday: { open: "07:00", close: "22:00" },
  friday: { open: "07:00", close: "22:00" },
  saturday: { open: "07:00", close: "22:00" },
  sunday: { open: "07:00", close: "22:00" }
};

// Map coordinates for the business location
export const mapCoordinates: Coordinates = {
  latitude: 9.0297,  // Approximate coordinates for Wesen area
  longitude: 38.7658
};

// Menu categories information
export const menuCategories: MenuCategoryInfo[] = [
  {
    id: "coffee",
    name: "Coffee & Espresso",
    description: "Traditional Ethiopian coffee and modern espresso drinks",
    order: 1
  },
  {
    id: "not-coffee",
    name: "Not Coffee",
    description: "Tea, fresh juices, and other beverages",
    order: 2
  },
  {
    id: "snacks",
    name: "Traditional Snacks & Pastries",
    description: "Ethiopian pastries and light snacks",
    order: 3
  },
  {
    id: "meals",
    name: "Light Meals",
    description: "Traditional Ethiopian light meals and sandwiches",
    order: 4
  },
  {
    id: "retail",
    name: "Buy For Home",
    description: "Take home our premium Ethiopian coffee beans",
    order: 5
  }
];

// Landmarks near the business for better directions
export const nearbyLandmarks = [
  "Near Ararat Hotel",
  "Close to Kara Road junction",
  "Walking distance from Wesen Market",
  "5 minutes from Yeka Sub-City office"
];

// Payment methods accepted
export const paymentMethods = [
  "Cash (Ethiopian Birr)",
  "Telebirr",
  "CBE Mobile Banking",
  "Bank transfers"
];

// Main business information
export const businessInfo: BusinessInfo = {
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
    coordinates: "2RHP+VCW",
    full: "Ararat-Kara Road, Wesen Area, Yeka Sub-City, Addis Ababa, Ethiopia"
  },
  contact: {
    phone: "+251 911 60 91 57",
    displayPhone: "091 160 91 57",
    email: "info@melalacoffee.com", // placeholder
    social: {
      facebook: "Melala Cafe and Restaurant",
      instagram: "melalacoffee", 
      telegram: "melalacoffee", 
      tiktok: "melalacoffee" 
    }
  },
  hours: businessHours,
  description: {
    tagline: "Authentic Ethiopian Coffee in the Heart of Wesen",
    mission: "To share the authentic Ethiopian coffee culture and create a community gathering place rooted in traditional coffee ceremonies and values of quality, community, tradition, and sustainability.",
    story: "Melala Coffee was founded with a vision to bring authentic Ethiopian coffee culture to the heart of Wesen, celebrating our rich heritage through traditional coffee ceremonies and community connections."
  }
};

// Utility function to get current status with timezone handling
export function getCurrentStatus(): { isOpen: boolean; status: string; nextChange?: string } {
  // Addis Ababa is UTC+3 (EAT - East Africa Time)
  const now = new Date();
  const eatOffset = 3 * 60; // 3 hours in minutes
  const localOffset = now.getTimezoneOffset(); // Local timezone offset in minutes (negative for ahead of UTC)
  
  // Calculate EAT time
  const eatTime = new Date(now.getTime() + (eatOffset + localOffset) * 60 * 1000);
  
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const currentDay = dayNames[eatTime.getDay()] as keyof WeeklyHours;
  const currentHour = eatTime.getHours();
  const currentMinute = eatTime.getMinutes();
  const currentTimeInMinutes = currentHour * 60 + currentMinute;
  
  // Get today's hours
  const todayHours = businessHours[currentDay];
  
  // Handle closed days
  if (todayHours.closed) {
    return {
      isOpen: false,
      status: "Closed",
      nextChange: getNextOpenTime(eatTime)
    };
  }
  
  // Parse opening and closing times
  const [openHour, openMinute] = todayHours.open.split(':').map(Number);
  const [closeHour, closeMinute] = todayHours.close.split(':').map(Number);
  
  const openTimeInMinutes = openHour * 60 + openMinute;
  const closeTimeInMinutes = closeHour * 60 + closeMinute;
  
  const isOpen = currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes;
  
  let status: string;
  let nextChange: string | undefined;
  
  if (isOpen) {
    status = "Open Now";
    // Calculate time until closing
    const minutesUntilClose = closeTimeInMinutes - currentTimeInMinutes;
    if (minutesUntilClose <= 60) {
      status = `Closing in ${minutesUntilClose}min`;
    }
    nextChange = `Closes at ${todayHours.close}`;
  } else if (currentTimeInMinutes < openTimeInMinutes) {
    // Before opening today
    status = "Closed";
    const minutesUntilOpen = openTimeInMinutes - currentTimeInMinutes;
    if (minutesUntilOpen <= 60) {
      status = `Opening in ${minutesUntilOpen}min`;
    }
    nextChange = `Opens at ${todayHours.open}`;
  } else {
    // After closing today
    status = "Closed";
    nextChange = getNextOpenTime(eatTime);
  }
  
  return {
    isOpen,
    status,
    nextChange
  };
}

// Helper function to get next opening time
function getNextOpenTime(currentEatTime: Date): string {
  const daysOfWeek: (keyof WeeklyHours)[] = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const currentDay = currentEatTime.getDay();
  
  // Check the next 7 days for the next opening
  for (let i = 1; i <= 7; i++) {
    const nextDayIndex = (currentDay + i) % 7;
    const nextDayName = daysOfWeek[nextDayIndex];
    const nextDayHours = businessHours[nextDayName];
    
    if (!nextDayHours.closed) {
      const dayName = String(nextDayName).charAt(0).toUpperCase() + String(nextDayName).slice(1);
      return `Opens ${i === 1 ? 'tomorrow' : dayName} at ${nextDayHours.open}`;
    }
  }
  
  return "Check hours";
}

// Function to format hours for display
export function formatBusinessHours(): Array<{ day: string; hours: string; isToday: boolean }> {
  const daysOfWeek = [
    { key: 'monday' as keyof WeeklyHours, label: 'Monday' },
    { key: 'tuesday' as keyof WeeklyHours, label: 'Tuesday' },
    { key: 'wednesday' as keyof WeeklyHours, label: 'Wednesday' },
    { key: 'thursday' as keyof WeeklyHours, label: 'Thursday' },
    { key: 'friday' as keyof WeeklyHours, label: 'Friday' },
    { key: 'saturday' as keyof WeeklyHours, label: 'Saturday' },
    { key: 'sunday' as keyof WeeklyHours, label: 'Sunday' }
  ];
  
  const now = new Date();
  const eatOffset = 3 * 60;
  const localOffset = now.getTimezoneOffset();
  const eatTime = new Date(now.getTime() + (eatOffset + localOffset) * 60 * 1000);
  
  const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const currentDayName = dayNames[eatTime.getDay()];
  
  return daysOfWeek.map(({ key, label }) => {
    const dayHours = businessHours[key];
    const isToday = key === currentDayName;
    
    let hours: string;
    if (dayHours.closed) {
      hours = 'Closed';
    } else {
      // Convert 24-hour format to 12-hour format for display
      const openTime = formatTime12Hour(dayHours.open);
      const closeTime = formatTime12Hour(dayHours.close);
      hours = `${openTime} - ${closeTime}`;
    }
    
    return {
      day: label,
      hours,
      isToday
    };
  });
}

// Helper function to convert 24-hour time to 12-hour format
function formatTime12Hour(time24: string): string {
  const [hours, minutes] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

// Function to check if currently within business hours
export function isWithinBusinessHours(customTime?: Date): boolean {
  const { isOpen } = getCurrentStatus();
  return isOpen;
}

// Function to get estimated wait time message
export function getWaitTimeMessage(): string {
  const { isOpen, status } = getCurrentStatus();
  
  if (isOpen) {
    return "Orders typically ready in 10-15 minutes";
  } else {
    return `We're currently ${status.toLowerCase()}. Call during business hours to place your order.`;
  }
}

// Complete menu items data
export const menuItems: MenuItem[] = [
  // Coffee & Espresso
  {
    id: "jebena-coffee",
    name: "Traditional Jebena Coffee",
    nameAmharic: "ጀበና ቡና",
    description: "Traditional Ethiopian coffee ceremony with freshly roasted beans, served in three rounds (Abol, Tona, Baraka)",
    price: { amount: 45, currency: "ETB" },
    category: "coffee",
    dietary: ["vegan"],
    featured: true,
    available: true
  },
  {
    id: "espresso",
    name: "Espresso",
    description: "Rich, bold shot of our signature Ethiopian single-origin coffee",
    price: { amount: 25, currency: "ETB" },
    category: "coffee",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "macchiato",
    name: "Macchiato",
    description: "Espresso topped with steamed milk foam and a touch of sweetness",
    price: { amount: 35, currency: "ETB" },
    category: "coffee",
    dietary: [],
    available: true
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Perfect balance of espresso, steamed milk, and milk foam",
    price: { amount: 40, currency: "ETB" },
    category: "coffee",
    dietary: [],
    featured: true,
    available: true
  },
  {
    id: "latte",
    name: "Latte",
    description: "Smooth espresso with steamed milk and light foam",
    price: { amount: 42, currency: "ETB" },
    category: "coffee",
    dietary: [],
    available: true
  },
  {
    id: "americano",
    name: "Americano",
    description: "Espresso diluted with hot water for a lighter coffee experience",
    price: { amount: 30, currency: "ETB" },
    category: "coffee",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "mocha",
    name: "Mocha",
    description: "Rich espresso with chocolate syrup, steamed milk, and whipped cream",
    price: { amount: 48, currency: "ETB" },
    category: "coffee",
    dietary: [],
    available: true
  },
  {
    id: "cold-brew",
    name: "Cold Brew Coffee",
    description: "Smooth, less acidic coffee brewed cold for 12+ hours",
    price: { amount: 38, currency: "ETB" },
    category: "coffee",
    dietary: ["vegan"],
    available: true
  },

  // Not Coffee
  {
    id: "red-tea",
    name: "Ethiopian Red Tea (Shai)",
    nameAmharic: "ሻይ",
    description: "Traditional spiced black tea with ginger, cardamom, and cinnamon",
    price: { amount: 20, currency: "ETB" },
    category: "not-coffee",
    dietary: ["vegan"],
    featured: true,
    available: true
  },
  {
    id: "green-tea",
    name: "Green Tea",
    description: "Light and refreshing green tea",
    price: { amount: 18, currency: "ETB" },
    category: "not-coffee",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "fresh-orange",
    name: "Fresh Orange Juice",
    description: "Freshly squeezed orange juice",
    price: { amount: 35, currency: "ETB" },
    category: "not-coffee",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "avocado-juice",
    name: "Avocado Juice",
    description: "Creamy avocado blended with milk and honey",
    price: { amount: 45, currency: "ETB" },
    category: "not-coffee",
    dietary: [],
    featured: true,
    available: true
  },
  {
    id: "mango-juice",
    name: "Fresh Mango Juice",
    description: "Sweet and tropical fresh mango juice",
    price: { amount: 40, currency: "ETB" },
    category: "not-coffee",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "hot-chocolate",
    name: "Hot Chocolate",
    description: "Rich and creamy hot chocolate with whipped cream",
    price: { amount: 38, currency: "ETB" },
    category: "not-coffee",
    dietary: [],
    available: true
  },

  // Traditional Snacks & Pastries
  {
    id: "sambosa",
    name: "Sambosa",
    nameAmharic: "ሳምቦሳ",
    description: "Crispy pastry filled with spiced lentils or meat",
    price: { amount: 15, currency: "ETB" },
    category: "snacks",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "kolo",
    name: "Kolo (Roasted Barley)",
    nameAmharic: "ቆሎ",
    description: "Traditional roasted barley snack, perfect with coffee",
    price: { amount: 12, currency: "ETB" },
    category: "snacks",
    dietary: ["vegan", "gluten-free"],
    featured: true,
    available: true
  },
  {
    id: "dabo-bread",
    name: "Dabo Bread",
    nameAmharic: "ዳቦ",
    description: "Traditional Ethiopian bread, soft and slightly sweet",
    price: { amount: 10, currency: "ETB" },
    category: "snacks",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "honey-bread",
    name: "Honey Bread",
    description: "Sweet bread with Ethiopian honey",
    price: { amount: 18, currency: "ETB" },
    category: "snacks",
    dietary: [],
    available: true
  },
  {
    id: "pastries",
    name: "Assorted Pastries",
    description: "Daily selection of fresh baked pastries",
    price: { amount: 20, currency: "ETB" },
    category: "snacks",
    dietary: [],
    available: true
  },

  // Light Meals
  {
    id: "egg-sandwich",
    name: "Egg Sandwich",
    description: "Fresh bread with scrambled eggs and vegetables",
    price: { amount: 35, currency: "ETB" },
    category: "meals",
    dietary: [],
    available: true
  },
  {
    id: "tuna-sandwich",
    name: "Tuna Sandwich",
    description: "Fresh tuna salad sandwich with lettuce and tomatoes",
    price: { amount: 45, currency: "ETB" },
    category: "meals",
    dietary: [],
    available: true
  },
  {
    id: "vegetable-sandwich",
    name: "Vegetable Sandwich",
    description: "Fresh vegetables with avocado spread",
    price: { amount: 30, currency: "ETB" },
    category: "meals",
    dietary: ["vegan"],
    featured: true,
    available: true
  },
  {
    id: "breakfast-platter",
    name: "Ethiopian Breakfast",
    nameAmharic: "ቁርስ",
    description: "Traditional breakfast with bread, honey, butter, and tea",
    price: { amount: 55, currency: "ETB" },
    category: "meals",
    dietary: [],
    available: true
  },
  {
    id: "fruit-salad",
    name: "Fresh Fruit Salad",
    description: "Seasonal fresh fruits with honey dressing",
    price: { amount: 40, currency: "ETB" },
    category: "meals",
    dietary: ["vegan"],
    available: true
  },

  // Buy For Home (Retail)
  {
    id: "green-beans-250g",
    name: "Green Coffee Beans (250g)",
    nameAmharic: "ጥሬ ቡና",
    description: "Premium single-origin Ethiopian green coffee beans from Yirgacheffe region",
    price: { amount: 120, currency: "ETB" },
    category: "retail",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "roasted-beans-250g",
    name: "Roasted Coffee Beans (250g)",
    description: "Freshly roasted Ethiopian coffee beans, medium roast",
    price: { amount: 150, currency: "ETB" },
    category: "retail",
    dietary: ["vegan"],
    featured: true,
    available: true
  },
  {
    id: "ground-coffee-250g",
    name: "Ground Coffee (250g)",
    description: "Freshly ground coffee, perfect for home brewing",
    price: { amount: 145, currency: "ETB" },
    category: "retail",
    dietary: ["vegan"],
    available: true
  },
  {
    id: "coffee-gift-set",
    name: "Coffee Gift Set",
    description: "Beautiful gift box with roasted beans, traditional cup, and incense",
    price: { amount: 280, currency: "ETB" },
    category: "retail",
    dietary: ["vegan"],
    available: true
  }
];

// Helper function to get menu items by category
export function getMenuItemsByCategory(categoryId: string): MenuItem[] {
  return menuItems.filter(item => item.category === categoryId && item.available);
}

// Helper function to get featured menu items
export function getFeaturedMenuItems(): MenuItem[] {
  return menuItems.filter(item => item.featured && item.available);
}

// Helper function to get all available menu items
export function getAllMenuItems(): MenuItem[] {
  return menuItems.filter(item => item.available);
}

// Team members data
export const teamMembers = [
  {
    name: "Almaz Tadesse",
    nameAmharic: "አልማዝ ታደሰ",
    role: "Founder & Head Barista",
    roleAmharic: "መስራች እና ዋና ባሪስታ",
    bio: "Almaz founded Melala Coffee with a passion for sharing authentic Ethiopian coffee culture. With over 15 years of experience in coffee roasting and ceremony traditions, she ensures every cup honors our heritage.",
    specialty: "Traditional Coffee Ceremony & Single-Origin Roasting",
    yearsExperience: 15,
    image: {
      src: "/hero-coffee-ceremony.jpg",
      alt: "Almaz Tadesse - Founder and Head Barista"
    }
  },
  {
    name: "Daniel Bekele", 
    nameAmharic: "ዳኒኤል በቀለ",
    role: "Coffee Roaster & Quality Manager",
    roleAmharic: "የቡና ማንቨር እና የጥራት ሀላፊ",
    bio: "Daniel brings expertise in modern roasting techniques while respecting traditional methods. He works directly with farmers to source the best beans and maintains our high quality standards.",
    specialty: "Bean Sourcing & Roasting Profiles",
    yearsExperience: 8,
    image: {
      src: "/hero-coffee-ceremony.jpg", 
      alt: "Daniel Bekele - Coffee Roaster"
    }
  },
  {
    name: "Hanan Mohammed",
    nameAmharic: "ሐናን መሀመድ", 
    role: "Customer Experience Manager",
    roleAmharic: "የደንበኞች ተሞክሮ ሀላፊ",
    bio: "Hanan creates the welcoming atmosphere that makes Melala Coffee feel like home. She speaks multiple languages and loves sharing stories about Ethiopian coffee culture with visitors.",
    specialty: "Community Relations & Cultural Education",
    yearsExperience: 5,
    image: {
      src: "/hero-coffee-ceremony.jpg",
      alt: "Hanan Mohammed - Customer Experience Manager" 
    }
  },
  {
    name: "Yosef Assefa",
    nameAmharic: "ዮሴፍ አሰፋ",
    role: "Assistant Barista",
    roleAmharic: "ረዳት ባሪስታ",
    bio: "Yosef is passionate about learning traditional coffee preparation methods and brings fresh energy to our team. He's studying business and dreams of opening his own café someday.", 
    specialty: "Specialty Drinks & Customer Service",
    yearsExperience: 2,
    image: {
      src: "/hero-coffee-ceremony.jpg",
      alt: "Yosef Assefa - Assistant Barista"
    }
  }
];

// Helper function to get all team members
export function getTeamMembers(): ExtendedTeamMember[] {
  return teamMembers;
}