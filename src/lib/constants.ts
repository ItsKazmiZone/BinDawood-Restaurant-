import heroBbq from "@/assets/hero-bbq.jpg";
import dishMalaiBoti from "@/assets/dish-malai-boti.jpg";
import dishBiryani from "@/assets/dish-biryani.jpg";
import dishHandi from "@/assets/dish-handi.jpg";
import dishWings from "@/assets/dish-wings.jpg";
import dishDessert from "@/assets/dish-dessert.jpg";
import interior from "@/assets/interior.jpg";
import exterior from "@/assets/exterior.jpg";

export const images = {
  heroBbq,
  dishMalaiBoti,
  dishBiryani,
  dishHandi,
  dishWings,
  dishDessert,
  interior,
  exterior,
};

export const RESTAURANT = {
  name: "Bindawood Restaurant",
  urduName: "بن داؤد",
  category: "Family Restaurant",
  address: "Hattian Village, Kamra Kalan, Pakistan",
  phone: "0315 0642111",
  phoneTel: "+923150642111",
  whatsapp: "923150642111",
  rating: 4.0,
  reviewCount: "596+",
  priceRange: "Rs. 2,000–3,000 per person",
  mapsQuery: "Bindawood Restaurant Hattian Village Kamra Kalan",
};

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export const MENU_CATEGORIES = [
  "BBQ",
  "Biryani",
  "Pakistani Cuisine",
  "Karahi",
  "Handi",
  "Chinese",
  "Fast Food",
  "Salads",
  "Desserts",
  "Beverages",
] as const;

// Fallback image per category for menu items without an uploaded image.
export const CATEGORY_IMAGE: Record<string, string> = {
  BBQ: dishMalaiBoti,
  Biryani: dishBiryani,
  "Pakistani Cuisine": dishHandi,
  Karahi: dishHandi,
  Handi: dishHandi,
  Chinese: dishWings,
  "Fast Food": dishWings,
  Salads: dishDessert,
  Desserts: dishDessert,
  Beverages: dishDessert,
};

export const FEATURED_DISHES = [
  { name: "Malai Boti", img: dishMalaiBoti, tag: "Signature BBQ" },
  { name: "Hyderabadi Biryani", img: dishBiryani, tag: "House Favorite" },
  { name: "Chicken Handi", img: dishHandi, tag: "Creamy & Rich" },
  { name: "Honey Wings", img: dishWings, tag: "Crowd Pleaser" },
  { name: "Chocolate Ice Cream", img: dishDessert, tag: "Sweet Treat" },
  { name: "Russian Salad", img: dishDessert, tag: "Fresh" },
];

export const OPENING_HOURS = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
].map((d) => ({ day: d, hours: "12 PM – 11:30 PM" }));

export const WHY_CHOOSE_US = [
  { icon: "Users", title: "Family Friendly", desc: "A warm, comfortable space for the whole family." },
  { icon: "Flame", title: "Premium BBQ", desc: "Charcoal-grilled to smoky perfection." },
  { icon: "Trees", title: "Outdoor Seating", desc: "Beautiful open-air dining under the stars." },
  { icon: "DoorClosed", title: "Private Dining", desc: "Exclusive rooms for special occasions." },
  { icon: "Car", title: "Spacious Parking", desc: "Plenty of free, secure parking." },
  { icon: "Accessibility", title: "Wheelchair Accessible", desc: "Step-free access throughout." },
  { icon: "Bike", title: "Delivery Available", desc: "Hot, fresh food to your doorstep." },
  { icon: "CalendarCheck", title: "Reservations", desc: "Book your table in advance with ease." },
];

export const EXPERIENCES = [
  { title: "Family Gatherings", desc: "Spacious seating perfect for big families." },
  { title: "Romantic Dining", desc: "Intimate, ambient corners for couples." },
  { title: "Group Events", desc: "Host friends and colleagues with ease." },
  { title: "Lunch Meetings", desc: "A relaxed setting for business lunches." },
  { title: "Birthday Celebrations", desc: "Make every birthday memorable." },
  { title: "Outdoor Dining", desc: "Al fresco evenings with warm lighting." },
];

export const SERVICES = ["Dine-In", "Takeaway", "Delivery", "Outdoor Seating", "Private Dining Rooms", "Reservations"];
