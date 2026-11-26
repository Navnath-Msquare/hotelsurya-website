export const hotelInfo = {
  name: "Hotel Surya Pride",
  tagline: "Luxury Stay • Multi-Cuisine Family Dining • Executive Bar • Grand Celebrations",
  phone: "+91 96076 66880",
  formattedPhone: "+91 96076 66880",
  phoneRaw: "919607666880",
  contacts: {
    reception: {
      label: "Reception",
      phone: "+91 96076 66880",
      phoneRaw: "919607666880",
      desc: "24/7 Front Desk & Stay Reservations"
    },
    manager: {
      label: "Manager",
      phone: "+91 81033 64628",
      phoneRaw: "918103364628",
      desc: "Guest Assistance & Property Operations"
    },
    banquet: {
      label: "Banquet & Other Corporate Bookings",
      phone: "+91 96040 70999",
      phoneRaw: "919604070999",
      desc: "Hall Booking, Conferences & Events"
    }
  },
  email: "info@hotelsuryapride.com",
  instagramUrl: "https://www.instagram.com/hotelsuryapride",
  instagramHandle: "@hotelsuryapride",
  googleShareUrl: "https://share.google/iIDnu5tdzzwTZvfhK",
  address: "Collector Office Road, Opp. Collector Office / Near Shivaji Putala, Khadakpura, Nanded, Maharashtra - 431601",
  landmark: "Opposite Collector Office, 4 mins from Nanded Railway Station",
  timing: {
    checkIn: "12:00 PM",
    checkOut: "11:00 AM",
    restaurant: "11:00 AM to 11:30 PM",
    bar: "11:00 AM to 11:30 PM",
    roomService: "24 Hours Available"
  },
  nearbyAttractions: [
    { name: "Hazur Sahib Nanded Railway Station", distance: "1.2 km", time: "4 mins" },
    { name: "Sachkhand Gurudwara (Hazur Sahib)", distance: "2.4 km", time: "7 mins" },
    { name: "District Collector Office", distance: "100 m", time: "1 min walk" },
    { name: "Shivaji Putala Chowk", distance: "300 m", time: "2 mins walk" },
    { name: "Nanded Central Bus Stand", distance: "1.8 km", time: "5 mins" },
    { name: "Nanded Airport (Guru Gobind Singh Ji)", distance: "6.5 km", time: "15 mins" }
  ]
};

export const roomCategories = [
  {
    id: "deluxe-ac",
    title: "Deluxe Executive Room",
    subTitle: "Ideal for Solo Travelers & Business Executives",
    image: "/hotel-surya/room-deluxe.jpg",
    description: "Elegant, modern air-conditioned room tailored for solo travelers, business executives, and couples seeking premium comfort in the heart of Nanded.",
    features: ["Air Conditioning", "King Size Bed", "High-Speed Wi-Fi", "Smart LED TV", "Modern Attached Bath", "24/7 Hot Water", "Complimentary Toiletries", "Daily Housekeeping", "24/7 Room Service"],
    badge: "Most Popular"
  },
  {
    id: "super-deluxe",
    title: "Super Deluxe Room",
    subTitle: "Spacious Luxury, Premium Ambience & Work Desk",
    image: "/hotel-surya/room-super-deluxe.jpg",
    description: "Spacious luxury sanctuary featuring plush bedding, tasteful modern interiors, work desk, and ambient lighting for a restful stay.",
    features: ["Premium AC", "Custom King Mattress", "Fast Free Wi-Fi", "43\" HD Smart TV", "Tea/Coffee Maker", "Work Station & Seating", "Complimentary Mineral Water", "Premium Bath Linens", "Rapid Room Service"],
    badge: "Premium Comfort"
  },
  {
    id: "family-suite",
    title: "Grand Family Suite",
    subTitle: "Designed for Families & Hazur Sahib Pilgrims",
    image: "/hotel-surya/room-family-suite.jpg",
    description: "Designed for families, pilgrims visiting Hazur Sahib, and group travelers. Offers generous living space, multiple sleeping arrangements, and hospitality.",
    features: ["Multiple Bedding Options", "Living & Seating Area", "Dual AC Controls", "High-Speed Wi-Fi", "Large Wardrobe", "Refrigerator / Minibar", "24-Hour Hot/Cold Water", "Priority Room Service", "Free Car Parking"],
    badge: "Ideal for Families"
  }
];

export const restaurantMenu = {
  starters: [
    { name: "Murgh Malai Tikka", desc: "Chef's signature tender chicken morsels marinated in cream, cheese, and subtle aromatic spices.", tag: "Chef's Special", veg: false },
    { name: "Surya Pride Special Kebab", desc: "House secret spiced succulent chicken skewers roasted to perfection in the clay tandoor.", tag: "Bestseller", veg: false },
    { name: "Tandoori Chicken Platter", desc: "Full roasted whole chicken tossed with house spices, served with mint dip & laccha pyaaz.", tag: "Popular", veg: false },
    { name: "Paneer Malai Tikka", desc: "Soft cottage cheese cubes infused in fresh cream, cardamoms, and char-grilled with bell peppers.", tag: "Pure Veg", veg: true },
    { name: "Crispy Corn & Veg Salt-Pepper", desc: "Golden sweet corn kernels and farm vegetables tossed with garlic and crushed black pepper.", tag: "Pure Veg", veg: true },
    { name: "Chicken Crispy Chilly", desc: "Indo-Chinese crunchy fried chicken strips glazed in spicy oriental garlic sauce.", tag: "Spicy", veg: false }
  ],
  mains: [
    { name: "Butter Chicken Royale", desc: "Classic smoky shredded tandoori chicken cooked in rich velvety makhani butter-cashew gravy.", tag: "Bestseller", veg: false },
    { name: "Surya Pride Handi Chicken", desc: "Slow-cooked country chicken prepared with traditional Marathwada & Maharashtrian spices.", tag: "Local Favorite", veg: false },
    { name: "Paneer Butter Masala", desc: "Fresh cottage cheese bathed in mildly sweet and rich tomato-butter gravy.", tag: "Pure Veg", veg: true },
    { name: "Veg Kolhapuri Special", desc: "Mixed seasonal vegetables cooked in authentic zesty, spicy Kolhapuri red masala.", tag: "Spicy Veg", veg: true },
    { name: "Dal Tadka Punjabi", desc: "Yellow lentils tempered with ghee, cumin seeds, garlic, and fresh coriander.", tag: "Pure Veg", veg: true },
    { name: "Dum Biryani (Chicken / Mutton)", desc: "Long-grain basmati rice layered with marinated meat, saffron milk, and aromatic potli spices.", tag: "Must Try", veg: false }
  ],
  bar: [
    { name: "Signature Surya Sunset Cocktail", desc: "Vodka infused with orange zest, passion fruit cordial, and a dash of grenadine.", tag: "Cocktail", veg: false },
    { name: "Classic Long Island Iced Tea (LIIT)", desc: "5 white spirits with lemon juice and cola splash. Refreshing and potent.", tag: "Premium", veg: false },
    { name: "Whiskey & Scotch Collection", desc: "Single Malts, Blended Scotches, and Premium Indian Whiskies served with choices of mixers.", tag: "Spirits", veg: false },
    { name: "Chilled Draught & Bottled Beers", desc: "Wide selection of Indian and imported lagers, wheat beers, and strong brews.", tag: "Chilled Beer", veg: false },
    { name: "Blue Lagoon Mocktail", desc: "Curacao syrup, fresh lemon, mint, and soda. Non-alcoholic family favorite.", tag: "Mocktail", veg: true },
    { name: "Virgin Mojito", desc: "Crushed fresh mint, lime wedges, cane sugar, and chilled sparkling soda.", tag: "Mocktail", veg: true }
  ]
};

export const hotelAmenities = [
  { icon: "Wifi", title: "Free High-Speed Wi-Fi", desc: "Seamless internet access across all rooms, restaurant, and lobby areas." },
  { icon: "UtensilsCrossed", title: "Multi-Cuisine Restaurant", desc: "Family dining serving delicious Indian, Chinese, Tandoori & Maharashtrian cuisine." },
  { icon: "Wine", title: "Executive Bar", desc: "Well-stocked bar offering top shelf spirits, chilled beers, wines, and signature cocktails." },
  { icon: "Users", title: "Banquet & Conference", desc: "Spacious AC hall for corporate meetings, birthday parties, ring ceremonies, and events." },
  { icon: "Car", title: "Free Valet & Secure Parking", desc: "Dedicated on-premise parking with 24/7 surveillance for your vehicles." },
  { icon: "Clock", title: "24/7 Front Desk & Support", desc: "Always available front desk staff ready to assist check-ins, local travel, and room service." },
  { icon: "MapPin", title: "Heart of Nanded", desc: "Directly opposite Collector Office, near Shivaji Putala & 4 mins from Hazur Sahib Station." },
  { icon: "ShieldCheck", title: "Cleanliness & Safety", desc: "Rigorous daily sanitization, CCTV surveillance, and hygienic food prep standards." }
];

export const instagramPosts = [
  {
    id: 1,
    imageUrl: "/hotel-surya/hero-bar.jpg",
    caption: "Experience fine hospitality and luxury ambiance at Hotel Surya Pride Executive Bar & Lounge. #HotelSuryaPride #NandedHotels",
    likes: "420",
    comments: "32"
  },
  {
    id: 2,
    imageUrl: "/hotel-surya/dining-table66.jpg",
    caption: "Savor the royal flavours of chef-special curries and sizzling tandoori treats on Table 66. #FineDining #SuryaPride",
    likes: "389",
    comments: "28"
  },
  {
    id: 3,
    imageUrl: "/hotel-surya/lobby-atrium.jpg",
    caption: "Grand indoor atrium with fountain garden and serene atmosphere at Hotel Surya Pride, Nanded. #LuxuryStay #CollectorOfficeRoad",
    likes: "512",
    comments: "44"
  },
  {
    id: 4,
    imageUrl: "/hotel-surya/bar-arch.jpg",
    caption: "Unwind your evenings at our executive bar with curated cocktails, scotches and chilled brews. #NightlifeNanded #SuryaPrideBar",
    likes: "367",
    comments: "19"
  },
  {
    id: 5,
    imageUrl: "/hotel-surya/bar-table51.jpg",
    caption: "Chilled beverages and relaxed table dining vibes on Table 51 at Hotel Surya Pride. Scan QR for instant digital menu. #SuryaPride",
    likes: "478",
    comments: "35"
  },
  {
    id: 6,
    imageUrl: "/hotel-surya/food-dish.jpg",
    caption: "Authentic spicy regional delicacies and mouthwatering soups crafted with perfection. #FoodLovers #NandedHotels",
    likes: "614",
    comments: "52"
  }
];

export const reviews = [
  {
    name: "Gurpreet Singh",
    city: "Amritsar",
    rating: 5,
    text: "We visited Nanded for Sachkhand Hazur Sahib Darshan. Hotel Surya Pride was located just minutes from the railway station and gurudwara. Extremely polite staff, clean AC rooms, and prompt room service!",
    purpose: "Pilgrimage Stay"
  },
  {
    name: "Rajesh Kulkarni",
    city: "Pune",
    rating: 5,
    text: "Opposite the Collector Office, location is unbeatable for official and business work. The family restaurant food was surprisingly delicious, especially the Murgh Malai Tikka and Dal Tadka.",
    purpose: "Business & Dining"
  },
  {
    name: "Dr. Sandeep Patil",
    city: "Nanded",
    rating: 5,
    text: "We hosted a 60-person family birthday party in their Banquet Hall. The management took care of everything from audio setup to tasty buffet food. Highly recommended venue in Nanded!",
    purpose: "Banquet Event"
  },
  {
    name: "Anand Deshmukh",
    city: "Hyderabad",
    rating: 5,
    text: "The bar ambience is very decent and the service is swift. Ample car parking space and very attentive staff. Our stay was truly comfortable.",
    purpose: "Weekend Leisure"
  }
];
