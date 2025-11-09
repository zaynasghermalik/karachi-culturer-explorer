export const translations = {
  en: {
    // Navigation
    discover: "Discover",
    map: "Map",
    bookmarks: "Bookmarks",
    search: "Search",
    settings: "Settings",
    
    // Discover Page
    exploreKarachi: "Explore Karachi's Culture",
    exploreDescription: "Discover the best food, art, and cultural events in the city",
    featured: "Featured Places",
    allPlaces: "All Places",
    nearMe: "Near Me",
    
    // Categories
    food: "Food",
    art: "Art",
    events: "Events",
    all: "All",
    
    // Place Details
    hours: "Hours",
    contact: "Contact",
    address: "Address",
    getDirections: "Get Directions",
    share: "Share",
    openNow: "Open Now",
    closed: "Closed",
    
    // Actions
    bookmark: "Bookmark",
    removeBookmark: "Remove Bookmark",
    viewDetails: "View Details",
    viewOnMap: "View on Map",
    
    // Search & Filters
    searchPlaces: "Search places, events...",
    filterByCategory: "Filter by Category",
    neighborhoods: "Neighborhoods",
    priceRange: "Price Range",
    openNowFilter: "Open Now",
    clearFilters: "Clear Filters",
    
    // Bookmarks Page
    myBookmarks: "My Bookmarks",
    noBookmarks: "No bookmarks yet",
    noBookmarksDescription: "Start exploring and save your favorite places",
    exploreNow: "Explore Now",
    
    // Settings
    language: "Language",
    english: "English",
    urdu: "Urdu",
    clearData: "Clear Local Data",
    clearDataConfirm: "Are you sure you want to clear all local data?",
    about: "About",
    version: "Version",
    
    // Offline
    offline: "You're offline",
    offlineDescription: "Some content may not be available",
    cachedPages: "Cached pages available",
    
    // Common
    close: "Close",
    cancel: "Cancel",
    confirm: "Confirm",
    save: "Save",
    loading: "Loading...",
    error: "Error",
    tryAgain: "Try Again",
    
    // Geolocation
    locationPermission: "Location Permission Required",
    locationPermissionDescription: "We need your location to show nearby places",
    enableLocation: "Enable Location",
    locationDenied: "Location access denied",
  },
  ur: {
    // Navigation
    discover: "دریافت کریں",
    map: "نقشہ",
    bookmarks: "محفوظ شدہ",
    search: "تلاش",
    settings: "ترتیبات",
    
    // Discover Page
    exploreKarachi: "کراچی کی ثقافت دریافت کریں",
    exploreDescription: "شہر میں بہترین کھانے، فن اور ثقافتی تقریبات دریافت کریں",
    featured: "نمایاں مقامات",
    allPlaces: "تمام مقامات",
    nearMe: "میرے قریب",
    
    // Categories
    food: "کھانا",
    art: "فن",
    events: "تقریبات",
    all: "تمام",
    
    // Place Details
    hours: "اوقات",
    contact: "رابطہ",
    address: "پتہ",
    getDirections: "سمت حاصل کریں",
    share: "شیئر کریں",
    openNow: "ابھی کھلا",
    closed: "بند",
    
    // Actions
    bookmark: "محفوظ کریں",
    removeBookmark: "محفوظ سے ہٹائیں",
    viewDetails: "تفصیلات دیکھیں",
    viewOnMap: "نقشے پر دیکھیں",
    
    // Search & Filters
    searchPlaces: "مقامات، تقریبات تلاش کریں...",
    filterByCategory: "زمرے کے لحاظ سے فلٹر کریں",
    neighborhoods: "علاقے",
    priceRange: "قیمت کی حد",
    openNowFilter: "ابھی کھلا",
    clearFilters: "فلٹر صاف کریں",
    
    // Bookmarks Page
    myBookmarks: "میرے محفوظ شدہ",
    noBookmarks: "ابھی تک کوئی محفوظ نہیں",
    noBookmarksDescription: "دریافت کرنا شروع کریں اور اپنے پسندیدہ مقامات محفوظ کریں",
    exploreNow: "ابھی دریافت کریں",
    
    // Settings
    language: "زبان",
    english: "انگریزی",
    urdu: "اردو",
    clearData: "مقامی ڈیٹا صاف کریں",
    clearDataConfirm: "کیا آپ واقعی تمام مقامی ڈیٹا صاف کرنا چاہتے ہیں؟",
    about: "کے بارے میں",
    version: "ورژن",
    
    // Offline
    offline: "آپ آف لائن ہیں",
    offlineDescription: "کچھ مواد دستیاب نہیں ہو سکتا",
    cachedPages: "محفوظ شدہ صفحات دستیاب ہیں",
    
    // Common
    close: "بند کریں",
    cancel: "منسوخ کریں",
    confirm: "تصدیق کریں",
    save: "محفوظ کریں",
    loading: "لوڈ ہو رہا ہے...",
    error: "خرابی",
    tryAgain: "دوبارہ کوشش کریں",
    
    // Geolocation
    locationPermission: "مقام کی اجازت درکار ہے",
    locationPermissionDescription: "قریبی مقامات دکھانے کے لیے ہمیں آپ کے مقام کی ضرورت ہے",
    enableLocation: "مقام فعال کریں",
    locationDenied: "مقام تک رسائی مسترد",
  },
};

export type TranslationKey = keyof typeof translations.en;
