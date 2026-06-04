export interface Room {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  size: number; // in m²
  guests: number;
  beds: string;
  view: string;
  rating: number;
  reviewsCount: number;
  amenities: {
    icon: string;
    name: string;
  }[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  details: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  author: string;
  image: string;
  readTime: string;
  comments: {
    author: string;
    date: string;
    text: string;
  }[];
}

export interface GalleryItem {
  id: string;
  image: string;
  category: 'rooms' | 'spa' | 'restaurant' | 'pool' | 'beach';
  title: string;
}

export const branches = [
  { id: 'zakynthos', name: 'Zante Beach Resort - Zakynthos', location: 'Laganas Beach, Zakynthos, Greece' },
  { id: 'corfu', name: 'Zante Palace Hotel - Corfu', location: 'Paleokastritsa, Corfu, Greece' },
  { id: 'athens', name: 'Zante Urban Suites - Athens', location: 'Plaka, Athens, Greece' }
];

export const roomsData: Room[] = [
  {
    id: 'single-room',
    name: 'Single Room',
    slug: 'single-room',
    price: 89,
    description: 'Cozy and modern room designed for solo travelers, featuring high-speed Wi-Fi and elegant decor.',
    longDescription: 'Our Single Rooms offer the perfect blend of comfort and functionality for solo travelers or business guests. Beautifully decorated in soft, natural tones inspired by the Mediterranean landscape, each room features a comfortable single bed with premium cotton linens, a dedicated workspace, and a modern marble bathroom with luxury amenities. Enjoy peaceful garden views and outstanding service.',
    image: '/images/room_single.jpg',
    gallery: [
      '/images/room_single.jpg',
      '/images/hero2.jpg',
      '/images/about1.jpg'
    ],
    size: 25,
    guests: 1,
    beds: '1 Single Bed',
    view: 'Garden View',
    rating: 4.8,
    reviewsCount: 24,
    amenities: [
      { icon: 'Wifi', name: 'Free Wi-Fi' },
      { icon: 'Tv', name: '42" Smart TV' },
      { icon: 'Coffee', name: 'Nespresso Machine' },
      { icon: 'Wind', name: 'Air Conditioning' },
      { icon: 'Lock', name: 'In-room Safe' },
      { icon: 'Wine', name: 'Mini Bar' }
    ]
  },
  {
    id: 'double-room',
    name: 'Double Room',
    slug: 'double-room',
    price: 149,
    description: 'Spacious room ideal for couples, offering a king-size bed, private balcony, and stunning side sea views.',
    longDescription: 'The elegant Double Room at Zante Hotel is designed to provide couples with a relaxing and romantic retreat. Featuring a plush king-size bed, a stylish seating area, and a private furnished balcony, this room is the ultimate sanctuary. The modern design incorporates natural wood and marble, creating a warm, sophisticated atmosphere. Wake up to side views of the azure Ionian Sea and enjoy world-class room service.',
    image: '/images/room_double.jpg',
    gallery: [
      '/images/room_double.jpg',
      '/images/hero1.jpg',
      '/images/about2.jpg'
    ],
    size: 35,
    guests: 2,
    beds: '1 King Bed',
    view: 'Side Sea View',
    rating: 4.9,
    reviewsCount: 42,
    amenities: [
      { icon: 'Wifi', name: 'Free Wi-Fi' },
      { icon: 'Tv', name: '50" Smart TV' },
      { icon: 'Coffee', name: 'Nespresso Machine' },
      { icon: 'Wind', name: 'Air Conditioning' },
      { icon: 'Lock', name: 'In-room Safe' },
      { icon: 'Wine', name: 'Mini Bar' },
      { icon: 'Waves', name: 'Private Balcony' }
    ]
  },
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    slug: 'deluxe-room',
    price: 199,
    description: 'Our signature luxury room featuring panoramic ocean views, a private jacuzzi, and custom designer furnishings.',
    longDescription: 'Experience pure indulgence in our Deluxe Room. Positioned on the upper floors of the resort, these rooms offer breathtaking, unobstructed panoramic views of the sea and the resort\'s infinity pool. The highlights include a private outdoor jacuzzi on the spacious balcony, a sumptuous king-size bed, and high-end marble bathrooms with walk-in rain showers and premium bathrobes. Perfect for those seeking an extra touch of luxury.',
    image: '/images/room_deluxe.jpg',
    gallery: [
      '/images/room_deluxe.jpg',
      '/images/hero1.jpg',
      '/images/hero2.jpg'
    ],
    size: 45,
    guests: 3,
    beds: '1 King Bed & 1 Sofa Bed',
    view: 'Panoramic Sea View',
    rating: 4.95,
    reviewsCount: 68,
    amenities: [
      { icon: 'Wifi', name: 'Free Wi-Fi' },
      { icon: 'Tv', name: '55" OLED TV' },
      { icon: 'Coffee', name: 'Nespresso Machine' },
      { icon: 'Wind', name: 'Air Conditioning' },
      { icon: 'Lock', name: 'In-room Safe' },
      { icon: 'Wine', name: 'Premium Mini Bar' },
      { icon: 'Waves', name: 'Private Balcony & Jacuzzi' },
      { icon: 'Sparkles', name: 'VIP Welcome Amenities' }
    ]
  },
  {
    id: 'family-room',
    name: 'Family Suite',
    slug: 'family-suite',
    price: 249,
    description: 'Perfect for families, offering two separate bedrooms, a spacious living area, and direct access to the resort gardens.',
    longDescription: 'Designed with families in mind, our spacious Family Suite offers two completely separate bedrooms, a large living room, and two luxurious bathrooms. The master bedroom features a king-size bed, while the second bedroom is equipped with two comfortable twin beds. The suite opens directly onto a private terrace with lounge chairs and immediate access to the beautifully landscaped resort gardens and playground, ensuring a stress-free and joyful holiday for all ages.',
    image: '/images/room_family.jpg',
    gallery: [
      '/images/room_family.jpg',
      '/images/about1.jpg',
      '/images/room_double.jpg'
    ],
    size: 60,
    guests: 4,
    beds: '1 King Bed & 2 Twin Beds',
    view: 'Garden & Pool View',
    rating: 4.85,
    reviewsCount: 31,
    amenities: [
      { icon: 'Wifi', name: 'Free Wi-Fi' },
      { icon: 'Tv', name: '2x 50" Smart TVs' },
      { icon: 'Coffee', name: 'Nespresso Machine' },
      { icon: 'Wind', name: 'Air Conditioning' },
      { icon: 'Lock', name: 'In-room Safe' },
      { icon: 'Wine', name: 'Family Mini Bar' },
      { icon: 'Utensils', name: 'Microwave & Kitchenette' },
      { icon: 'Baby', name: 'Kids Amenities on Request' }
    ]
  },
  {
    id: 'royal-suite',
    name: 'Royal Penthouse Suite',
    slug: 'royal-penthouse-suite',
    price: 399,
    description: 'The pinnacle of luxury living. Features a private infinity pool, massive terrace, personal butler service, and 180° sea views.',
    longDescription: 'The Royal Penthouse Suite is the crown jewel of Hotel Zante. Occupying the entire top floor, this ultra-luxurious suite offers unrivaled 180-degree views of the golden beach and crystal-clear waters. It features a private heated infinity plunge pool on a massive 50 m² terrace, a spacious living and dining area, a master bedroom with a super king-size bed, and a grand marble bathroom with a freestanding soaking tub. Guests of the Royal Suite also enjoy 24-hour personal butler service, private airport transfers, and complimentary spa treatments.',
    image: '/images/room_royal.jpg',
    gallery: [
      '/images/room_royal.jpg',
      '/images/hero1.jpg',
      '/images/hero2.jpg',
      '/images/hero3.jpg'
    ],
    size: 90,
    guests: 4,
    beds: '1 Super King Bed',
    view: '180° Panoramic Sea View',
    rating: 5.0,
    reviewsCount: 15,
    amenities: [
      { icon: 'Wifi', name: 'High-Speed Wi-Fi' },
      { icon: 'Tv', name: '65" OLED Home Theater' },
      { icon: 'Coffee', name: 'Nespresso Vertuo & Premium Teas' },
      { icon: 'Wind', name: 'Climate Control' },
      { icon: 'Lock', name: 'Biometric Safe' },
      { icon: 'Wine', name: 'Complimentary Wine Cellar' },
      { icon: 'Waves', name: 'Private Heated Infinity Pool' },
      { icon: 'User', name: '24/7 Dedicated Butler' },
      { icon: 'Sparkles', name: 'Unlimited Luxury Spa Access' },
      { icon: 'Car', name: 'Private Chauffeur Airport Transfer' }
    ]
  }
];

export const servicesData: Service[] = [
  {
    id: 'restaurant',
    title: 'Gourmet Restaurant & Bar',
    description: 'Indulge in authentic Mediterranean and international delicacies crafted by our Michelin-starred chefs.',
    icon: 'Utensils',
    image: '/images/about2.jpg',
    details: 'Our signature restaurant "Ambrosia" offers a culinary journey through the flavors of Greece and the Mediterranean. Using only the freshest, locally sourced organic ingredients, our chefs create masterfully crafted dishes paired with a selection of premium local and international wines. Dine indoors in an elegant, air-conditioned dining room or alfresco on our sea-facing terrace under the stars. The Pool Bar offers refreshing signature cocktails and light snacks throughout the day.'
  },
  {
    id: 'spa',
    title: 'Luxury Spa & Wellness',
    description: 'Rejuvenate your body and soul in our sanctuary of wellness, offering holistic massages and facial treatments.',
    icon: 'Flower2',
    image: '/images/hero3.jpg',
    details: 'Step into "Aura Spa", a sanctuary designed to restore harmony and balance. Our facilities include a heated indoor pool, a Finnish sauna, an herbal steam bath, and a relaxation lounge. Our professional therapists offer a wide range of treatments, from traditional Greek olive oil massages and hot stone therapies to advanced anti-aging facials using luxury marine-based products. Couples massage suites are available for a shared romantic wellness experience.'
  },
  {
    id: 'pool',
    title: 'Infinity Swimming Pool',
    description: 'Soak up the Greek sun by our spectacular heated infinity pool, blending seamlessly with the blue horizon.',
    icon: 'Waves',
    image: '/images/hero1.jpg',
    details: 'Our heated freshwater infinity pool is the focal point of the resort. Designed to merge visually with the azure waters of the Ionian Sea, it offers a breathtaking setting for swimming or relaxing. The pool deck is lined with plush, comfortable double daybeds and umbrellas, available exclusively to hotel guests. Our attentive poolside service ensures that ice-cold towels, refreshing fruit platters, and your favorite beverages are delivered straight to your sunbed.'
  },
  {
    id: 'conference',
    title: 'Events & Conferences',
    description: 'Fully equipped modern meeting rooms and beautiful outdoor venues for weddings, banquets, and business events.',
    icon: 'Briefcase',
    image: '/images/about1.jpg',
    details: 'Zante Hotel provides an inspiring backdrop for business meetings, conferences, social banquets, and dream weddings. Our state-of-the-art "Olympus Conference Hall" can accommodate up to 150 guests and features the latest audiovisual technology, high-speed Wi-Fi, and customizable seating layouts. For weddings and private celebrations, our beachfront gardens and sea-view terraces offer a magical setting, complemented by our professional event planning and catering teams.'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    location: 'London, United Kingdom',
    rating: 5,
    comment: 'The most beautiful hotel I have ever stayed in. The staff was incredibly friendly and went above and beyond to make our anniversary special. The Deluxe Room with the jacuzzi was absolutely worth it. The views are spectacular!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120'
  },
  {
    id: '2',
    name: 'Marco Rossi',
    location: 'Milan, Italy',
    rating: 5,
    comment: 'An unforgettable vacation! The infinity pool is a masterpiece, offering views that look like a postcard. The food at Ambrosia restaurant was Michelin-star quality, and the wine list was outstanding. We will definitely return next year.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120'
  },
  {
    id: '3',
    name: 'Anna Müller',
    location: 'Munich, Germany',
    rating: 5,
    comment: 'Everything was absolutely perfect. From the complimentary airport transfer in a luxury vehicle to the seamless checkout, the service was impeccable. The Aura Spa was a dream - the hot stone massage is highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120'
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: 'things-to-do-zakynthos',
    title: '10 Unmissable Things to Do in Zakynthos Island',
    excerpt: 'Discover the hidden gems, stunning beaches, and rich cultural experiences of the beautiful Ionian island of Zakynthos.',
    content: 'Zakynthos, also known as Zante, is a paradise island in the Ionian Sea, famous for its dramatic cliffs, crystal-clear turquoise waters, and lush green landscapes. While most visitors head straight for the iconic Shipwreck Beach (Navagio), the island has so much more to offer. Here are 10 unmissable experiences for your next trip:\n\n1. Visit Navagio Beach (Shipwreck Cove) from the clifftop viewing platform for the ultimate photo.\n2. Explore the Blue Caves by renting a private boat or joining a guided tour.\n3. Swim with the endangered Caretta-Caretta sea turtles in Laganas Bay, a protected marine park.\n4. Watch the sunset from Keri Cliffs, where the sky turns vibrant shades of orange and pink.\n5. Walk around the historic Venetian Castle on Bohali Hill overlooking Zakynthos Town.\n6. Taste traditional Zakynthian olive oil at a local family-run olive press museum.\n7. Swim in the therapeutic sulfur waters of Xigia Beach, a natural open-air spa.\n8. Visit the remote village of Volimes to buy handmade lace, honey, and local cheese.\n9. Take a boat trip to Marathonisi (Turtle Island) and relax on its pristine sandy beaches.\n10. Indulge in authentic local gastronomy at a traditional seaside taverna.\n\nStaying at Zante Hotel puts you in the perfect central location to explore all these wonders while enjoying world-class luxury.',
    date: 'October 12, 2024',
    category: 'Travel Guide',
    author: 'Elena Georgiou',
    image: '/images/blog1.jpg',
    readTime: '6 min read',
    comments: [
      { author: 'John Doe', date: 'Oct 14, 2024', text: 'Excellent guide! We visited Keri Cliffs last night and the sunset was indeed magical.' },
      { author: 'Emily Smith', date: 'Oct 15, 2024', text: 'Can\'t wait to visit Marathonisi! Booking my stay at Zante Hotel right now!' }
    ]
  },
  {
    id: 'mediterranean-cuisine-secrets',
    title: 'The Secrets of Mediterranean Cuisine & Greek Gastronomy',
    excerpt: 'Explore the health benefits and rich flavors of Greek olive oil, fresh seafood, and organic herbs in our gourmet kitchen.',
    content: 'The Mediterranean diet is globally celebrated not only for its rich, mouthwatering flavors but also for its outstanding health benefits. At Zante Hotel\'s Ambrosia Restaurant, we elevate traditional Greek gastronomy into a fine dining experience, keeping the core principles of Mediterranean cooking alive.\n\nWhat makes Greek cuisine so special? It lies in the simplicity and quality of the ingredients:\n\n- Extra Virgin Olive Oil: The liquid gold of Greece. We use organic, cold-pressed olive oil sourced from local groves in Zakynthos for all our dishes.\n- Fresh Herbs: Wild oregano, rosemary, thyme, and mint grow abundantly on the island. These herbs add deep, aromatic notes to our meats and seafood.\n- Local Seafood: Sourced daily from local fishermen, our fish, octopus, and calamari are grilled to perfection with lemon and olive oil, retaining their natural oceanic sweetness.\n- Organic Vegetables: Vine-ripened tomatoes, crisp cucumbers, eggplants, and sweet peppers form the basis of our salads and slow-cooked dishes.\n- Feta and Greek Yogurt: Authentic, tangy cheeses and creamy yogurts add richness and probiotic benefits to our meals.\n\nAt Ambrosia, our Michelin-starred chefs combine these historic ingredients with modern culinary techniques, creating dishes like slow-roasted lamb shoulder with rosemary-infused jus, and pan-seared sea bass over wild greens. Join us for a culinary masterclass or a wine-tasting evening to unlock these secrets yourself.',
    date: 'September 28, 2024',
    category: 'Gastronomy',
    author: 'Chef Nikos Pappas',
    image: '/images/blog2.jpg',
    readTime: '5 min read',
    comments: [
      { author: 'Sophia Loren', date: 'Sep 30, 2024', text: 'The sea bass I had at Ambrosia was the best fish I have ever tasted in my life!' }
    ]
  },
  {
    id: 'spa-award-win',
    title: 'Zante Hotel Receives Prestige Luxury Spa Award 2024',
    excerpt: 'We are thrilled to announce that Aura Spa has been crowned the Best Luxury Hotel Spa in Greece at the European Spa Awards.',
    content: 'We are incredibly proud to share some exciting news with our guests and friends: Zante Hotel\'s Aura Spa has been officially awarded the title of "Best Luxury Hotel Spa in Greece" at the prestigious European Wellness & Spa Awards 2024 held in Paris.\n\nThis award recognizes our commitment to delivering exceptional wellness experiences, innovative treatments, and outstanding customer service. Over the past year, we have expanded our spa menu to include advanced marine biotech facials, local organic honey wraps, and sound-healing therapy sessions.\n\n"We are absolutely thrilled to receive this recognition," says Maria Solomou, our Spa Director. "Our team of therapists works tirelessly to create a personalized sanctuary of wellness for every guest. This award is a testament to their passion, expertise, and dedication to the healing arts."\n\nTo celebrate this milestone, we are offering all guests booking a stay in October a complimentary 30-minute stress-relief back massage and unlimited access to our heated indoor pool, steam room, and sauna facilities. Come and experience award-winning tranquility at Aura Spa.',
    date: 'September 15, 2024',
    category: 'Awards & News',
    author: 'Maria Solomou',
    image: '/images/blog3.jpg',
    readTime: '4 min read',
    comments: []
  }
];

export const galleryItems: GalleryItem[] = [
  { id: 'g1', image: '/images/hero1.jpg', category: 'pool', title: 'Infinity Pool Sunset' },
  { id: 'g2', image: '/images/hero2.jpg', category: 'rooms', title: 'Deluxe Room View' },
  { id: 'g3', image: '/images/hero3.jpg', category: 'spa', title: 'Aura Spa Massage' },
  { id: 'g4', image: '/images/about1.jpg', category: 'pool', title: 'Resort Exterior & Gardens' },
  { id: 'g5', image: '/images/about2.jpg', category: 'restaurant', title: 'Ambrosia Fine Dining' },
  { id: 'g6', image: '/images/room_single.jpg', category: 'rooms', title: 'Single Room Interior' },
  { id: 'g7', image: '/images/room_double.jpg', category: 'rooms', title: 'Double Room Balcony' },
  { id: 'g8', image: '/images/room_family.jpg', category: 'rooms', title: 'Family Suite Lounge' },
  { id: 'g9', image: '/images/room_royal.jpg', category: 'rooms', title: 'Royal Suite Private Pool' },
  { id: 'g10', image: '/images/blog1.jpg', category: 'beach', title: 'Navagio Beach Zakynthos' },
  { id: 'g11', image: '/images/blog2.jpg', category: 'restaurant', title: 'Greek Salad & Mezze' },
  { id: 'g12', image: '/images/blog3.jpg', category: 'spa', title: 'Hot Stone Therapy' }
];
