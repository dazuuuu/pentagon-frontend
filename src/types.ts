export type ExperienceType = 'Wildlife' | 'Coast' | 'Culture & Food' | 'Hiking';

export type PhysicalRating = 'Easy' | 'Moderate' | 'Challenging';

export interface TourItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string;
  stay: string;
}

export interface Tour {
  id: string;
  title: string;
  tagline: string;
  region: string;
  experienceType: ExperienceType;
  duration: string;
  durationDays: number;
  groupSize: string;
  physicalRating: PhysicalRating;
  bestTimeToVisit: string;
  price: string;
  priceNumber: number;
  highlights: string[];
  images: string[];
  overview: string;
  itinerary: TourItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  country: string;
  flagEmoji: string;
  tourName: string;
  rating: number;
  quote: string;
  date: string;
  avatar: string;
}

export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface EnquirySubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferredTourId: string;
  preferredTourTitle: string;
  travelDates: string;
  travelersCount: number;
  experienceInterest: string;
  message: string;
  createdAt: string;
}

export type HeroVideoType = 'file' | 'youtube' | 'direct';

export interface HeroConfig {
  type: HeroVideoType;
  src: string;
  youtubeId?: string;
  fallbackImage: string;
  title: string;
  subtitle: string;
}
