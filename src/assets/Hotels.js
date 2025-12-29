// ================= Assets =================
import hotel1 from "../assets/Grand.jpg";
import hotel2 from "../assets/Hotel_1.jpg";
import hotel3 from "../assets/Hotel_2.jpg";
import hotel4 from "../assets/Hotel_3.jpg";
import hotel5 from "../assets/Hotel_4.jpg";
import Mekkah from "../assets/mekkah.jpg";
import Lux from "../assets/lux.jpg";

import Pyramids from "../assets/pyramids.jpg";
import Riydha from "../assets/riyadh.jpg";
import Luxor from "../assets/luxor.jpg";
import Turkey from "../assets/turkey.jpg";
import Dubai from "../assets/dubai.jpg";
export const assetImg = { Mekkah, Lux };

// ================= Services =================
export const services = [
  {
    title: "Luxury Rooms",
    description:
      "Spacious and fully equipped rooms with modern amenities for a comfortable stay.",
    icon: "🏨",
  },
  {
    title: "Fine Dining",
    description:
      "Enjoy a wide variety of international cuisines prepared by world-class chefs.",
    icon: "🍽️",
  },
  {
    title: "Spa & Wellness",
    description:
      "Relax and rejuvenate with our premium spa, sauna, and massage treatments.",
    icon: "💆",
  },
  {
    title: "Swimming Pool",
    description:
      "Take a refreshing dip in our indoor & outdoor swimming pools.",
    icon: "🏊",
  },
  {
    title: "24/7 Room Service",
    description:
      "Round-the-clock room service to cater to all your needs anytime.",
    icon: "🛎️",
  },
];

// ================= News =================
export const newsArticles = [
  {
    img: hotel1,
    title: "Spa & Wellness Renovations Completed",
    date: "August 15, 2025",
    excerpt:
      "Our spa and wellness center has been fully renovated to provide a more relaxing and rejuvenating experience for our guests.",
  },
  {
    img: hotel2,
    title: "Grand Opening of Our New Luxury Wing",
    date: "September 5, 2025",
    excerpt:
      "We are excited to announce the grand opening of our brand-new luxury wing, featuring state-of-the-art rooms and exclusive amenities.",
  },
  {
    img: hotel1,
    title: "Chef’s Special Menu This Season",
    date: "August 28, 2025",
    excerpt:
      "Our world-class chefs have curated a seasonal fine-dining menu with fresh ingredients and unique flavors you won’t forget.",
  },
];

// ================= Hotel Categories =================
export const hotelCategories = [
  {
    id: 1,
    category: "Luxury",
    description: "5-star hotels with premium services",
    image: hotel1,

  },
  {
    id: 2,
    category: "Budget",
    description: "Affordable and comfortable stays",
    image: hotel2,
  },
  {
    id: 3,
    category: "Resort",
    description: "Relaxing beach and mountain resorts",
    image: hotel3,
  },
  {
    id: 4,
    category: "Business",
    description: "Hotels designed for corporate guests",
    image: hotel4,
  },
  {
    id: 5,
    category: "Boutique",
    description: "Unique, stylish, and modern hotels",
    image: hotel5,
  },
  {
    id: 6,
    category: "Family",
    description: "Hotels perfect for family vacations",
    image: hotel3,

  },
];

// ================= Hotels Data =================
const hotelImages = [hotel1, hotel2, hotel3, hotel4, hotel5];

export const hotels = [
  {
    _id: "hotel1",
    name: "Grand Palace Hotel",
    featureImg: hotel1,
    image: hotelImages,
    category: "Luxury",
    rating: 4.8,
    pricePerNight: 250,
    location: {
      city: "Dubai",
      country: "UAE",
      address: "Downtown, Sheikh Zayed Road",
    },
    amenities: ["Free WiFi", "Pool", "Spa", "Gym", "Airport Pickup"],
    about:
      "The Grand Palace Hotel offers world-class luxury with breathtaking views of the skyline. Perfect for both business and leisure travelers.",
    guestName: "Ahmed Salama",
  },
  {
    _id: "hotel2",
    name: "Cozy Inn",
    featureImg: hotel2,
    image: hotelImages,
    category: "Budget",
    rating: 4.2,
    pricePerNight: 60,
    location: {
      city: "Cairo",
      country: "Egypt",
      address: "Tahrir Square, Downtown",
    },
    amenities: ["Free WiFi", "Breakfast Included", "24/7 Front Desk"],
    about:
      "Cozy Inn is a budget-friendly option offering clean rooms and great hospitality in the heart of Cairo.",
    guestName: "Ahmed Ali",
  },
  {
    _id: "hotel3",
    name: "Blue Lagoon Resort",
    featureImg: hotel3,
    image: hotelImages,
    category: "Resort",
    rating: 4.7,
    pricePerNight: 180,
    location: {
      city: "Maldives",
      country: "Maldives",
      address: "Private Island, North Atoll",
    },
    amenities: ["Beachfront", "Pool", "Spa", "Water Sports", "All-inclusive"],
    about:
      "Blue Lagoon Resort provides the ultimate beach escape with crystal-clear waters, private villas, and unforgettable sunsets.",
    guestName: "Sare khaled",
  },

  {
    _id: "hotel4",
    name: "City Business Hotel",
    featureImg: hotel4,
    image: hotelImages,
    category: "Business",
    rating: 4.5,
    pricePerNight: 140,
    location: {
      city: "London",
      country: "UK",
      address: "Canary Wharf, Business Bay",
    },
    amenities: ["Conference Rooms", "High-Speed Internet", "Gym", "Lounge"],
    about:
      "City Business Hotel is designed for professionals, offering meeting spaces, high-speed internet, and modern amenities.",
    guestName: "Emma Williams",
  },
  {
    _id: "hotel5",
    name: "Boutique Elegance",
    featureImg: hotel1,
    image: hotelImages,
    category: "Boutique",
    rating: 4.6,
    pricePerNight: 120,
    location: {
      city: "Paris",
      country: "France",
      address: "Champs-Élysées, 8th Arrondissement",
    },
    amenities: ["Designer Rooms", "Rooftop Café", "Art Gallery"],
    about:
      "Boutique Elegance blends modern design with Parisian charm, offering guests a stylish and intimate stay.",
    guestName: "Sophia Martinez",
  },
  {
    _id: "hotel6",
    name: "Family Comfort Stay",
    featureImg: hotel2,
    image: hotelImages,
    category: "Family",
    rating: 4.3,
    pricePerNight: 90,
    location: {
      city: "Orlando",
      country: "USA",
      address: "International Drive, near Disney World",
    },
    amenities: ["Kids’ Play Area", "Family Suites", "Free Breakfast", "Pool"],
    about:
      "Family Comfort Stay is ideal for family vacations, offering large suites, child-friendly activities, and easy access to theme parks.",
    guestName: "Michael Brown",
  },
];

// ================= Testimonials =================
export const testimonials = [
  {
    name: "Sarah Johnson",
    review:
      "The Grand Palace Hotel was absolutely amazing. The service and facilities were top-notch. I’ll definitely come back!",
    rating: 5,
    hotelId: "hotel1",
  },
  {
    name: "Ahmed Ali",
    review:
      "Cozy Inn was perfect for my short stay in Cairo. Affordable, clean, and in a great location.",
    rating: 4,
    hotelId: "hotel2",
  },
  {
    name: "Emma Williams",
    review:
      "Blue Lagoon Resort is paradise on Earth! I loved the beach and the private villa experience.",
    rating: 5,
    hotelId: "hotel3",
  },
  {
    name: "John Smith",
    review:
      "City Business Hotel had everything I needed for work travel. Fast WiFi and quiet rooms.",
    rating: 4,
    hotelId: "hotel4",
  },
  {
    name: "Sophia Martinez",
    review:
      "Boutique Elegance was so stylish! Loved the rooftop café and the Parisian vibe.",
    rating: 5,
    hotelId: "hotel5",
  },
  {
    name: "Michael Brown",
    review:
      "Family Comfort Stay was perfect for our kids. They enjoyed the play area and pool every day.",
    rating: 4,
    hotelId: "hotel6",
  },
];

// ================= Destination =================
export const Destination = [
  {
    id: 1,
    image: Pyramids,
    title: "Cairo",
    city: "Cairo"
  },
  {
    id: 2,
    image: Dubai,
    title: "Dubai",
    city: "Dubai"
  },
  {
    id: 3,
    image: Riydha,
    title: "Orlando",
    city: "Orlando"

  },
  {
    id: 4,
    image: Luxor,
    title: "London",
    city: "London"

  },
  {
    id: 5,
    image: Turkey,
    title: "Paris",
    city: "Paris"
  },
  
  {
    id: 6,
    image: Turkey,
    title: "Maldives",
    city: "Maldives"

  },
];
