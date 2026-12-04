import { Service, ReviewItem, PhotoItem } from '../types';

export const SPA_INFO = {
  name: "Euro Spa Center",
  tagline: "Relax • Refresh • Rejuvenate",
  category: "Spa and Wellness Center",
  locationShort: "Banani, Dhaka",
  fullAddress: "73 Road No. 6, Banani, Dhaka 1213, Bangladesh",
  phone: "+880 1328-253172",
displayPhone: "01328-253172",
whatsappNumber: "8801328253172",
whatsappFormatted: "+880 1328-253172",
  email: "info@eurospacenter.com",
  rating: 4.8,
  reviewsCount: 30,
  status: "Open 10:00 AM – 10:00 PM",
  openingHours: "10:00 AM – 10:00 PM",
  googleMapsUrl: "https://www.google.com/maps/place/Euro+Spa+Center/@23.7931511,90.4030721,17z/data=!4m6!3m5!1s0x3755c7d7ea287605:0xde1e138b608693d5!8m2!3d23.7931511!4d90.4030721!16s%2Fg%2F11zbcx07pr",
  googlePlaceId: "ChIJBXYo6tfHVTcR1ZOGYIsTHt4",
  googleCid: "16005206941168178133",
  plusCode: "QCV3+76 Dhaka, Bangladesh",
  coordinates: {
    lat: 23.7931511,
    lng: 90.4030721
  },
  description: "Euro Spa Center is a premium spa and wellness center located in Banani, Dhaka. We offer professional Swedish Massage, Deep Tissue Massage, Aromatherapy, Hot Stone Massage, Body Scrub, and complete wellness therapy. Experience relaxation in a peaceful, hygienic, and luxurious environment with certified therapists."
};

export const SERVICES_DATA: Service[] = [
  {
    id: "dry-massage",
    name: "Dry Massage",
    durationRange: "30 / 60 / 90 Minutes",
    shortDescription: "A relaxing dry massage designed to release muscle tension and promote overall relaxation.",
    fullDescription: "A professional dry massage focused on relieving everyday muscle tension, improving relaxation, and helping the body feel refreshed.",
    image: "https://lh3.googleusercontent.com/geougc/AF1QipPLNOXvJcErsUyF-6Jorv4EaoC6kDl3WaDnpL6W=w1200-h800-k-no",
    popular: true,
    priceOptions: [
      { duration: "30 Minutes", price: "BDT 3,500", amount: 3500 },
      { duration: "60 Minutes", price: "BDT 5,500", amount: 5500 },
      { duration: "90 Minutes", price: "BDT 7,500", amount: 7500 }
    ],
    benefits: [
      "Relieves muscle tension",
      "Promotes relaxation",
      "Helps refresh the body"
    ]
  },
  {
    id: "oil-massage",
    name: "Oil Massage",
    durationRange: "30 / 60 / 90 Minutes",
    shortDescription: "A soothing oil massage designed to relax the body and ease everyday muscle tension.",
    fullDescription: "A professional oil massage using smooth massage techniques to help relax tired muscles and promote a calm, comfortable experience.",
    image: "https://lh3.googleusercontent.com/geougc/AF1QipPDGlDn8JiA8nC2xubXZCHfaV8c7sQkBsZr3iWL=w1200-h800-k-no",
    priceOptions: [
      { duration: "30 Minutes", price: "BDT 3,500", amount: 3500 },
      { duration: "60 Minutes", price: "BDT 5,500", amount: 5500 },
      { duration: "90 Minutes", price: "BDT 7,000", amount: 7000 }
    ],
    benefits: [
      "Relaxing oil massage",
      "Eases muscle tension",
      "Promotes relaxation"
    ]
  },
  {
    id: "aroma-body-massage",
    name: "Aroma Body Massage",
    durationRange: "30 / 60 / 90 Minutes",
    shortDescription: "A calming aroma body massage designed to relax the body and create a soothing spa experience.",
    fullDescription: "A relaxing aroma body massage combining soothing massage techniques with aromatic oils for a peaceful and refreshing experience.",
    image: "/photos/Image_Aug.webp",
    priceOptions: [
      { duration: "30 Minutes", price: "BDT 3,500", amount: 3500 },
      { duration: "60 Minutes", price: "BDT 5,500", amount: 5500 },
      { duration: "90 Minutes", price: "BDT 7,500", amount: 7500 }
    ],
    benefits: [
      "Calming spa experience",
      "Helps reduce everyday tension",
      "Promotes relaxation"
    ]
  },
  {
    id: "swedish",
    name: "Swedish Massage",
    durationRange: "60 / 90 Minutes",
    shortDescription: "A relaxing Swedish massage designed to ease muscle tension and promote overall relaxation.",
    fullDescription: "A professional Swedish massage using smooth, flowing massage techniques to help relax the body and relieve everyday muscle tension.",
    image: "https://lh3.googleusercontent.com/geougc/AF1QipPDGlDn8JiA8nC2xubXZCHfaV8c7sQkBsZr3iWL=w1200-h800-k-no",
    priceOptions: [
      { duration: "60 Minutes", price: "BDT 5,500", amount: 5500 },
      { duration: "90 Minutes", price: "BDT 7,500", amount: 7500 }
    ],
    benefits: [
      "Relieves muscle tension",
      "Promotes relaxation",
      "Calming massage experience"
    ]
  },
  {
    id: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    durationRange: "60 / 90 Minutes",
    shortDescription: "Deep tissue massage in Banani, Dhaka designed to relieve muscle tension, support relaxation, and promote overall body wellness.",
    fullDescription: "Deep tissue massage at Euro Spa Center in Banani, Dhaka uses focused massage techniques to help relieve muscle tension and promote relaxation.",
    image: "https://lh3.googleusercontent.com/geougc/AF1QipPDGlDn8JiA8nC2xubXZCHfaV8c7sQkBsZr3iWL=w1200-h800-k-no",
    priceOptions: [
      { duration: "60 Minutes", price: "BDT 6,500", amount: 6500 },
      { duration: "90 Minutes", price: "BDT 9,000", amount: 9000 }
    ],
    benefits: [
      "Relieves muscle tension",
      "Promotes deep relaxation",
      "Improves blood circulation"
    ]
  }
];

// Real reviews copied from the Euro Spa Center Google Business Profile.
// Only reviews with written text are listed. Keep this in sync with Google; do not add made-up reviews.
export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "g-ovi-hasan",
    name: "Ovi Hasan",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 5,
    date: "Nov 2026",
    reviewText: "One of the best spa experiences I've ever had! From the moment I walked into Euro Spa Center, I felt welcomed. The atmosphere was so calm and peaceful, and the massage was absolutely perfect. The therapists really know what they are doing. I left feeling relaxed, refreshed, and recharged. Definitely coming back again!",
    serviceUsed: "Google Review",
    verified: true
  },
  {
    id: "g-mahadimim",
    name: "Mahadimim",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 5,
    date: "Sep 2026",
    reviewText: "এটা খুব ভালো ছিলো। অসম্ভব সুন্দর।",
    serviceUsed: "Google Review",
    verified: true
  },
  {
    id: "g-nirjon-ahmed-nahid",
    name: "Nirjon Ahmed Nahid",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 5,
    date: "Aug 2026",
    reviewText: "Very good service.",
    serviceUsed: "Google Review",
    verified: true
  },
  {
    id: "g-web-dark-mode",
    name: "Web Dark mode",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 5,
    date: "Jun 2026",
    reviewText: "Ami kisu din dhore spa nibo vabtece but konta best hobe tar jonno Google gelam and i see Google recommend me \"Euro Spa Center\" then ami unader sthe contract kore sekhane gelam, tobe ja vabcelam tar theke mone hoi aktu besi valo service peyece....end of the day i'm thankful for your kindness, i will recommend all other people❤️✌️",
    serviceUsed: "Google Review",
    verified: true
  },
  {
    id: "g-akhi-akter",
    name: "Akhi Akter",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 5,
    date: "Jun 2026",
    reviewText: "Good service and good behaviour ❤️❤️",
    serviceUsed: "Google Review",
    verified: true
  },
  {
    id: "g-mujahidul-islam",
    name: "Mujahidul Islam",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 2,
    date: "Jun 2026",
    reviewText: "One of the best places I have visited recently. The service was professional, the atmosphere was relaxing, and every detail was handled with care. The team made me feel welcome from the moment I arrived. Definitely worth recommending to friends and family.",
    serviceUsed: "Google Review",
    verified: true
  },
  {
    id: "g-md-mohin",
    name: "Md Mohin",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 5,
    date: "Jun 2026",
    reviewText: "অসাধারণ এটা",
    serviceUsed: "Google Review",
    verified: true
  },
  {
    id: "g-mr-rifat-gaming",
    name: "MR RIFAT GAMING",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 5,
    date: "Jun 2026",
    reviewText: "Center ta onek vlo",
    serviceUsed: "Google Review",
    verified: true
  },
  {
    id: "g-jihad-fahim",
    name: "Jihad Fahim",
    avatar: "https://lh3.googleusercontent.com/a/default-user",
    rating: 5,
    date: "Jun 2026",
    reviewText: "Euro Spa Center provides a relaxing and professional experience. The staff are friendly, the environment is clean, and the service quality is excellent. A great place to unwind and refresh.",
    serviceUsed: "Google Review",
    verified: true
  }
];

export const USER_PROVIDED_PHOTOS: PhotoItem[] = [
  {
    id: "user-photo-new-1",
    title: "Euro Spa Center - Reception & Professional Team",
    category: "Ambience",
    image: "/photos/new (1).jpg",
    fallbackImage: "https://images.fresha.com/locations/location-profile-images/3078419/6606373/bf6dbe8d-a1bb-43c0-a36a-444b4488cbfa-EuroSpaCenter-BD-DhakaDivision-Dhaka-Gulshan-Fresha.jpg?class=venue-gallery-large",
    caption: "Welcoming therapists and courteous reception team at Euro Spa Center, Road 6, Banani."
  },
  {
    id: "user-photo-image-aug",
    title: "Euro Spa Center - Therapy Preparation & Setup",
    category: "Facilities",
    image: "/photos/Image_Aug.webp",
    fallbackImage: "https://images.fresha.com/locations/location-profile-images/3078419/6606376/6c4d7161-b109-48b1-a18b-a0229c27e418-EuroSpaCenter-BD-DhakaDivision-Dhaka-Gulshan-Fresha.jpg?class=venue-gallery-large",
    caption: "Therapist prepares massage table at Euro Spa Center, creating a clean and calm ambiance."
  },
  {
    id: "user-photo-euroo",
    title: "Euro Spa Center - Twin Therapy Suite",
    category: "Rooms",
    image: "/photos/euroo.webp",
    fallbackImage: "https://images.fresha.com/locations/location-profile-images/3078419/6606368/87e75dff-9ad8-4d19-9ff1-2226a94ec0c6-EuroSpaCenter-BD-DhakaDivision-Dhaka-Gulshan-Fresha.jpg?class=venue-gallery-large",
    caption: "Relaxing two-bed room with white sheets and cyan runners in a purple ambient room."
  },
  {
    id: "user-photo-euroo11",
    title: "Euro Spa Center - Ornate Golden VIP Suite",
    category: "Rooms",
    image: "/photos/euroo11.webp",
    fallbackImage: "https://images.fresha.com/locations/location-profile-images/3078419/6606369/08671ee0-a030-4fb2-98b6-ad2c4e69f7a2-EuroSpaCenter-BD-DhakaDivision-Dhaka-Gulshan-Fresha.jpg?class=venue-gallery-large",
    caption: "Tranquil massage room with cozy bed, ornate golden wallpaper, and patterned runner."
  },
  {
    id: "user-photo-euros",
    title: "Euro Spa Center - Twin Massage Beds & Seating",
    category: "Rooms",
    image: "/photos/euros.webp",
    fallbackImage: "https://images.fresha.com/locations/location-profile-images/3078419/6606372/b031a51d-f965-442f-91ed-7926b5d56992-EuroSpaCenter-BD-DhakaDivision-Dhaka-Gulshan-Fresha.jpg?class=venue-gallery-large",
    caption: "Cozy spa room with two massage beds and armchairs at Euro Spa Center, Banani."
  },
  {
    id: "user-photo-3r333",
    title: "Euro Spa Center - Serene Haven Spa Room",
    category: "Rooms",
    image: "/photos/3r333.webp",
    fallbackImage: "https://images.fresha.com/locations/location-profile-images/3078419/6606371/e8f6836a-ddd0-4280-b380-fc92a093ddde-EuroSpaCenter-BD-DhakaDivision-Dhaka-Gulshan-Fresha.jpg?class=venue-gallery-large",
    caption: "Tranquil therapy room with comfortable bed, ideal for relaxation at Euro Spa Center."
  }
];

export const OFFICIAL_GBP_PHOTOS: PhotoItem[] = [
  {
    id: "euro-gbp-reception",
    title: "Euro Spa Center Reception & Wellness Suite",
    category: "Ambience",
    image: "https://lh3.googleusercontent.com/geougc/AF1QipPLNOXvJcErsUyF-6Jorv4EaoC6kDl3WaDnpL6W=w1200-h800-k-no",
    caption: "Euro Spa Center welcoming reception and serene wellness lounge on Road 6, Banani."
  },
  {
    id: "euro-gbp-room-1",
    title: "Private Therapy Room & Massage Bed",
    category: "Rooms",
    image: "https://lh3.googleusercontent.com/geougc/AF1QipPDGlDn8JiA8nC2xubXZCHfaV8c7sQkBsZr3iWL=w1200-h800-k-no",
    caption: "Spacious, peaceful private therapy room prepared for professional massage sessions."
  },
  {
    id: "euro-gbp-room-2",
    title: "Relaxation Lounge & Therapy Suite",
    category: "Rooms",
    image: "https://lh3.googleusercontent.com/geougc/AF1QipMfFcEWQskswYvq9pqc2q9710n5SDABSA0t7nuN=w1200-h800-k-no",
    caption: "Hygienic and comfortable environment designed for stress relief and deep relaxation."
  },
  {
    id: "euro-gbp-facility",
    title: "Treatment Room & Wellness Amenities",
    category: "Facilities",
    image: "/photos/amenities.jpg",
    fallbackImage: "https://images.fresha.com/locations/location-profile-images/3078419/6606374/9265cde4-8bbf-40e3-84d0-dd5310acb293-EuroSpaCenter-BD-DhakaDivision-Dhaka-Gulshan-Fresha.jpg?class=venue-gallery-large",
    caption: "Hygienic facilities, modern amenities, and clean botanical essentials at Euro Spa Center."
  }
];

export const PHOTOS_DATA: PhotoItem[] = [
  ...USER_PROVIDED_PHOTOS,
  ...OFFICIAL_GBP_PHOTOS
];
