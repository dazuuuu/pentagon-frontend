import { Testimonial, FAQ } from '../types';

export const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Elena & Marcus Vance',
    country: 'United Kingdom',
    flagEmoji: '🇬🇧',
    tourName: '3-Day Maasai Mara Safari Experience',
    rating: 5,
    quote: 'Words cannot describe standing on the Mara plains watching a pride of lions at sunrise. Our driver-guide Joseph had an incredible instinct for wildlife. Everything was seamless from arrival at JKIA to our farewell bush dinner!',
    date: 'February 2026',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-2',
    author: 'David Chen',
    country: 'Canada',
    flagEmoji: '🇨🇦',
    tourName: '4-Day Diani Beach & Coastal Swahili Escape',
    rating: 5,
    quote: 'The combination of the wildlife safari with the Diani beach getaway was perfection. Snorkeling with wild dolphins off Wasini Island and tasting authentic Swahili seafood made this the trip of a lifetime.',
    date: 'January 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-3',
    author: 'Amina & Samuel Okyere',
    country: 'United States',
    flagEmoji: '🇺🇸',
    tourName: '5-Day Amboseli & Tsavo Wilderness Safari',
    rating: 5,
    quote: 'Seeing giant elephants grazing with Mount Kilimanjaro in the background took our breath away. Karibu Safaris handled every detail with extreme professionalism and care. We felt like family.',
    date: 'March 2026',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'test-4',
    author: 'Sophie Dubois',
    country: 'France',
    flagEmoji: '🇫🇷',
    tourName: '3-Day Swahili Spice & Culinary Safari',
    rating: 5,
    quote: 'As a food lover, learning to prepare authentic Swahili coconut fish in a local home kitchen was pure magic. Highly recommend Karibu Safaris to anyone seeking true cultural connection!',
    date: 'November 2025',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop'
  }
];

export const faqData: FAQ[] = [
  {
    id: 'faq-1',
    category: 'Travel & Visas',
    question: 'What entry requirements do foreign travelers need for Kenya?',
    answer: 'Foreign travelers visiting Kenya require an Electronic Travel Authorization (eTA), which can be easily applied for online at etakenya.go.ke prior to departure. Your passport must be valid for at least 6 months with 2 blank pages.'
  },
  {
    id: 'faq-2',
    category: 'Best Time to Visit',
    question: 'When is the best time for a safari and Great Migration?',
    answer: 'Kenya is a fantastic year-round destination! The Great Migration usually arrives in the Maasai Mara between July and October. Dry seasons (December to March and July to October) offer peak game viewing, while November to April is ideal for birdwatching and lush landscapes.'
  },
  {
    id: 'faq-3',
    category: 'Customization',
    question: 'Can we customize a tour or combine safari with a beach vacation?',
    answer: 'Absolutely! Most of our guests choose a "Bush & Beach" combo — spending 3 to 5 days on safari in the Maasai Mara or Amboseli, followed by relaxation on Diani Beach or Lamu Island. Simply mention your preferences in your enquiry.'
  },
  {
    id: 'faq-4',
    category: 'Safety & Health',
    question: 'Is Kenya safe for families and solo travelers?',
    answer: 'Yes, Kenya is a warm, welcoming nation with a well-established tourism infrastructure. All our tours feature private 4x4 vehicles, dedicated driver-guides, 24/7 emergency support, and stays at secure, reputable lodges and camps.'
  },
  {
    id: 'faq-5',
    category: 'Packing',
    question: 'What should I pack for a Kenya safari?',
    answer: 'Pack lightweight, neutral-colored clothing (khaki, tan, olive green), warm layers for early morning drives, comfortable walking shoes, a wide-brim hat, sunscreen, insect repellent, and a good camera/binoculars.'
  }
];
