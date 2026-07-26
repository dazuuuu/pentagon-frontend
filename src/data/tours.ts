import { Tour, HeroConfig } from '../types';

export const defaultHeroConfig: HeroConfig = {
  type: 'direct',
  // High quality Kenya wildlife & savannah MP4 direct video stream or fallback
  src: 'https://assets.mixkit.co/videos/preview/mixkit-elephants-walking-in-the-african-savannah-42861-large.mp4',
  youtubeId: 'eS4s2CscyQc', // Example safari video YouTube ID
  fallbackImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2000&auto=format&fit=crop',
  title: 'Experience the Untamed Soul of Kenya',
  subtitle: 'Handcrafted safaris across the Maasai Mara, pristine Swahili coastal getaways, sacred forest treks, and authentic cultural journeys.',
};

export const toursData: Tour[] = [
  {
    id: 'maasai-mara-3day',
    title: '3-Day Maasai Mara Safari Experience',
    tagline: 'Witness the iconic Big Five and dramatic plains of the Great Migration',
    region: 'Maasai Mara National Reserve',
    experienceType: 'Wildlife',
    duration: '3 Days / 2 Nights',
    durationDays: 3,
    groupSize: '2 - 6 Guests per 4x4',
    physicalRating: 'Easy',
    bestTimeToVisit: 'Year-round (Migration July – October)',
    price: 'From $680 pp',
    priceNumber: 680,
    featured: true,
    highlights: [
      'Daily Sunrise & Sunset Game Drives in a 4x4 Pop-up Land Cruiser',
      'Authentic Maasai Village & Cultural Blessing Ceremony',
      'Bush Sundowner Drinks over the Mara River Basin',
      'Optional Early Morning Hot Air Balloon Safari over the Plains'
    ],
    images: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200&auto=format&fit=crop', // Lion in Mara
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1200&auto=format&fit=crop', // Savannah sunset
      'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=1200&auto=format&fit=crop', // Cheetah
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop'  // Zebras
    ],
    overview: 'Step into the world-famous Maasai Mara National Reserve, Kenya’s premier game viewing destination. Home to the legendary Great Wildebeest Migration, lion prides, leopards, cheetahs, and vast acacia-dotted savannahs. Accompanied by expert local Maasai naturalists, this safari blends wildlife tracking with rich cultural storytelling.',
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Maasai Mara & Afternoon Game Drive',
        description: 'Depart Nairobi early morning, descending the Great Rift Valley escarpment with a stop at the breathtaking viewpoint. Arrive at your luxury safari camp in time for a freshly prepared Kenyan lunch. Head out on your first late afternoon game drive as nocturnal predators begin to stir.',
        meals: 'Lunch, Dinner',
        stay: 'Mara Sweet Acacia Tented Camp / Similar'
      },
      {
        day: 2,
        title: 'Full Day Game Tracking & Mara River Basin',
        description: 'Spend an exhilarating full day exploring the endless plains. Track the Big Five (lion, leopard, elephant, rhino, buffalo) and observe hippo pods along the Mara River. Enjoy a gourmet picnic lunch packed by your chef under an umbrella thorn acacia tree.',
        meals: 'Breakfast, Picnic Lunch, Bush Dinner',
        stay: 'Mara Sweet Acacia Tented Camp'
      },
      {
        day: 3,
        title: 'Maasai Cultural Village Visit & Return to Nairobi',
        description: 'Experience an authentic dawn encounter at a traditional Maasai Manyatta village. Learn about traditional fire-making, beadwork, and herbal medicine. After breakfast, journey back to Nairobi, arriving late afternoon with memories of a lifetime.',
        meals: 'Breakfast, Lunch',
        stay: 'Nairobi Hotel Drop-off / Airport Transfer'
      }
    ],
    inclusions: [
      'Transport in custom 4x4 Safari Land Cruiser with pop-up roof',
      'Services of a dedicated English/Swahili speaking professional safari guide',
      '2 Nights full board luxury tented accommodation',
      'All Maasai Mara reserve park entry fees & conservation levies',
      'Unlimited bottled mineral water on game drives',
      'Maasai Manyatta cultural village entry fee'
    ],
    exclusions: [
      'International flights & Kenya eTA entry fees',
      'Hot air balloon safari upgrade ($450 pp)',
      'Tips & gratuities for driver-guide & camp staff',
      'Personal travel insurance & alcoholic beverages'
    ]
  },
  {
    id: 'diani-coast-4day',
    title: '4-Day Diani Beach & Coastal Swahili Escape',
    tagline: 'Pristine white coral sands, dhow sailing, and rich Swahili coastal heritage',
    region: 'Kenyan Coast (Diani & Wasini Island)',
    experienceType: 'Coast',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    groupSize: 'Private & Small Groups',
    physicalRating: 'Easy',
    bestTimeToVisit: 'October – April (Clear waters & warm ocean)',
    price: 'From $590 pp',
    priceNumber: 590,
    featured: true,
    highlights: [
      'Relaxation on Diani Beach — Voted Africa’s Top Beach Destination',
      'Traditional Swahili Dhow Cruise & Dolphin Snorkeling at Kisite-Mpunguti',
      'Freshly caught Swahili Seafood Crab & Coconut Feast on Wasini Island',
      'Guided Fort Jesus & Mombasa Old Town Cultural Walking Tour'
    ],
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop', // Tropical beach
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop', // Snorkeling / underwater
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=1200&auto=format&fit=crop', // Sunset beach palms
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop'  // Coastal resort
    ],
    overview: 'Combine tropical relaxation with 1,000 years of Swahili maritime culture. Diani Beach offers powder-white sand fringed by turquoise Indian Ocean waters. Cruise on wooden dhows, swim with wild dolphins, taste cardamom-infused Swahili delights, and explore historic Mombasa.',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Diani & Oceanfront Welcome',
        description: 'Pick-up from Ukunda Airstrip or Mombasa SGR station and private transfer to your beach resort. Unwind under coconut palms, swim in the warm ocean, and enjoy a fresh mango-cocktail welcome.',
        meals: 'Dinner',
        stay: 'Diani Sea Resort / AfroChic Diani'
      },
      {
        day: 2,
        title: 'Wasini Island Dhow Safari & Kisite Marine Park',
        description: 'Board an authentic wooden dhow sail to Kisite-Mpunguti Marine National Park. Snorkel alongside sea turtles and playful dolphins in crystal-clear coral gardens. Enjoy a lavish Swahili seafood banquet on Wasini Island.',
        meals: 'Breakfast, Seafood Lunch, Dinner',
        stay: 'Diani Sea Resort'
      },
      {
        day: 3,
        title: 'Shimba Hills Reserve Trek or Beach Day',
        description: 'Option for a morning game drive at nearby Shimba Hills to spot rare Sable Antelopes and Sheldrick Waterfalls, or relax on Diani Beach with optional kitesurfing and paddleboarding.',
        meals: 'Breakfast, Dinner',
        stay: 'Diani Sea Resort'
      },
      {
        day: 4,
        title: 'Mombasa Old Town History Tour & Departure',
        description: 'Check out and visit 16th-century Fort Jesus (UNESCO World Heritage Site) and spice markets in Mombasa Old Town before your onward airport or train transfer.',
        meals: 'Breakfast, Swahili Spice Lunch',
        stay: 'Departure Transfer'
      }
    ],
    inclusions: [
      'Airport / SGR Railway private transfers',
      '3 Nights luxury beach resort stay with ocean view options',
      'Wasini Island full-day dhow cruise & Kisite Marine Park fees',
      'Snorkeling gear & professional marine guide',
      'Fort Jesus entry & Mombasa Old Town guided tour'
    ],
    exclusions: [
      'Domestic flights (Nairobi to Ukunda)',
      'Water sports & motorized personal activities',
      'Tips for boat crew & drivers'
    ]
  },
  {
    id: 'amboseli-tsavo-5day',
    title: '5-Day Amboseli Elephants & Tsavo Wilderness Safari',
    tagline: 'Gigantic elephant herds framed by Mt. Kilimanjaro and red soil wilderness',
    region: 'Amboseli & Tsavo West National Parks',
    experienceType: 'Wildlife',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    groupSize: '2 - 6 Guests',
    physicalRating: 'Easy',
    bestTimeToVisit: 'June – October & December – March',
    price: 'From $1,150 pp',
    priceNumber: 1150,
    featured: true,
    highlights: [
      'Unrivaled views of Mt. Kilimanjaro across Amboseli marshlands',
      'Close encounters with famous big tusked elephant bulls',
      'Mzima Springs underwater hippo observatory in Tsavo West',
      'Shetani Lava Flow & Ngulia Rhino Sanctuary'
    ],
    images: [
      'https://images.unsplash.com/photo-1551009175-15bdf9dcb580?q=80&w=1200&auto=format&fit=crop', // Elephants & Kilimanjaro
      'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=1200&auto=format&fit=crop', // Red soil Tsavo landscape
      'https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=1200&auto=format&fit=crop'  // Giraffe
    ],
    overview: 'An epic savannah journey traversing two of Kenya’s most scenic reserves. Amboseli is world-renowned for immense elephant herds against the snow-capped peak of Mount Kilimanjaro, while Tsavo West delivers rugged volcanic landscapes, natural springs, and red dust wildlife tracking.',
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Amboseli National Park',
        description: 'Morning drive south through Maasai country toward Amboseli. Arrive for lunch with views of Kilimanjaro. Afternoon game drive in search of lions, cheetahs, and vast herds of elephants.',
        meals: 'Lunch, Dinner',
        stay: 'Kilima Safari Camp Amboseli'
      },
      {
        day: 2,
        title: 'Observation Hill & Amboseli Marshes',
        description: 'Dawn game drive for early morning Kilimanjaro photography when clouds clear. Climb Observation Hill for a panoramic view of the wetlands teeming with pelicans and hippos.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Kilima Safari Camp Amboseli'
      },
      {
        day: 3,
        title: 'Amboseli to Tsavo West & Mzima Springs',
        description: 'Drive to Tsavo West National Park across the Shetani Lava Flow. Visit Mzima Springs, a subterranean water source producing 50 million gallons of crystal-clear water daily, where underwater observatories let you watch hippos and crocodiles.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Kilaguni Serena Lodge'
      },
      {
        day: 4,
        title: 'Ngulia Rhino Sanctuary & Tsavo Game Drives',
        description: 'Full day exploring Tsavo’s dramatic hills, volcanic caves, and dense acacia bush. Evening visit to Ngulia Rhino Sanctuary to track endangered black rhinos.',
        meals: 'Breakfast, Lunch, Dinner',
        stay: 'Kilaguni Serena Lodge'
      },
      {
        day: 5,
        title: 'Morning Safari & Return / Coast Extension',
        description: 'Final early morning game drive before departing toward Nairobi or continuing via SGR train to Mombasa/Diani Beach.',
        meals: 'Breakfast, Lunch',
        stay: 'Nairobi / Beach Extension'
      }
    ],
    inclusions: [
      'Private 4x4 Safari Vehicle with pop-up roof',
      '4 Nights full board accommodation',
      'All park entrance & sanctuary conservation fees',
      'Mzima Springs guided walk with armed ranger',
      'Unlimited drinking water in vehicle'
    ],
    exclusions: [
      'Visas & personal expenses',
      'Gratuities for driver and lodge staff'
    ]
  },
  {
    id: 'mt-kenya-karura-3day',
    title: '3-Day Mount Kenya & Forest Waterfall Eco-Hike',
    tagline: 'Trek ancient rainforests, sacred waterfalls, and afro-alpine landscapes',
    region: 'Mount Kenya National Park & Aberdares',
    experienceType: 'Hiking',
    duration: '3 Days / 2 Nights',
    durationDays: 3,
    groupSize: 'Max 8 Guests',
    physicalRating: 'Moderate',
    bestTimeToVisit: 'Year-round (Dry months Jan – Feb & July – Oct)',
    price: 'From $490 pp',
    priceNumber: 490,
    highlights: [
      'Guided canopy hike along Kamweti or Sirimon forest routes',
      'Spotting rare Sykes monkeys, Colobus monkeys & forest elephants',
      'Karura Forest cave exploration & 15m waterfall trail in Nairobi',
      'Organic farm-to-table dining at mountain lodge'
    ],
    images: [
      'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200&auto=format&fit=crop', // Forest trail
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=1200&auto=format&fit=crop', // Waterfall
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop'  // Alpine mountain peak
    ],
    overview: 'For active travelers and nature enthusiasts, this trek showcases Kenya’s lush green heart. Explore ancient montane rainforests on Mount Kenya, track forest wildlife with indigenous botanist guides, visit Mau Mau freedom fighter caves, and conclude with Nairobi’s famous Karura forest waterfalls.',
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Mt. Kenya Slopes & Canopy Walk',
        description: 'Drive north through tea and coffee plantations toward Nanyuki at the base of Mt. Kenya. Check into an eco-lodge and take an afternoon guided canopy walk through indigenous cedar and podocarpus forest.',
        meals: 'Lunch, Organic Dinner',
        stay: 'Castle Forest Lodge / Serena Mountain Lodge'
      },
      {
        day: 2,
        title: 'Full-Day Mt. Kenya Lower Alpine Trek',
        description: 'Embark on a day hike along the Sirimon Route reaching 3,300m altitude. Marvel at Giant Lobelias, alpine moorlands, and glacial streams while listening to bird calls from over 130 species.',
        meals: 'Breakfast, Trail Lunch, Dinner',
        stay: 'Castle Forest Lodge'
      },
      {
        day: 3,
        title: 'Karura Forest Caves Hike & Return to Nairobi',
        description: 'Return toward Nairobi for a 3-hour loop hike inside Karura Forest Reserve, visiting sacred Mau Mau caves and the spectacular Karura Waterfalls before evening drop-off.',
        meals: 'Breakfast, Garden Lunch',
        stay: 'Drop-off'
      }
    ],
    inclusions: [
      'Transport in comfortable safari minivan / 4x4',
      'Expert certified mountain trekking guides & armed forest rangers',
      '2 Nights eco-lodge accommodation with organic meals',
      'Mt. Kenya & Karura Forest conservation entry fees'
    ],
    exclusions: [
      'Personal hiking boots & rain gear',
      'Tips for mountain guides'
    ]
  },
  {
    id: 'kenyan-culinary-swahili-3day',
    title: '3-Day Swahili Spice & Nairobi Culinary Safari',
    tagline: 'Savor Nyama Choma masterclasses, Swahili street food, and specialty coffee',
    region: 'Nairobi & Coastal Swahili Hubs',
    experienceType: 'Culture & Food',
    duration: '3 Days / 2 Nights',
    durationDays: 3,
    groupSize: '2 - 10 Guests',
    physicalRating: 'Easy',
    bestTimeToVisit: 'Year-round',
    price: 'From $420 pp',
    priceNumber: 420,
    highlights: [
      'Authentic Nyama Choma (Kenyan Roasted Goat) feast & Kachumbari tasting',
      'Hands-on Swahili cooking masterclass (Viazi Karai, Samosa, Swahili Coconut Fish)',
      'Specialty Kenyan Arabica Coffee Farm cupping in Kiambu',
      'Night street food safari in Mombasa / Nairobi West'
    ],
    images: [
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop', // Grilled meat / food
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop', // Spiced dishes
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop'  // Coffee farm
    ],
    overview: 'Dive deep into Kenya’s vibrant culinary traditions. From open-air local grills in Nairobi to cardamom-scented Swahili spice markets, this tour connects foodies with traditional chefs, coffee roasters, and local food historians.',
    itinerary: [
      {
        day: 1,
        title: 'Nairobi Coffee Farm Cupping & Open Air Grill',
        description: 'Morning tour of a historic Kiambu coffee estate to trace coffee from bean to cup with expert baristas. In the evening, visit a renowned local Nyama Choma spot to sample charcoal-grilled meats, ugali, and spicy kachumbari salad.',
        meals: 'Lunch, Dinner',
        stay: 'Boutique Hotel Nairobi'
      },
      {
        day: 2,
        title: 'Swahili Kitchen Cooking Class & Spice Market',
        description: 'Learn the secrets of coastal Swahili cuisine in a hands-on masterclass led by Mama Amina. Master coconut fish (Samaki wa Kupaka), mahamri, pilau rice, and fresh tamarind juice.',
        meals: 'Breakfast, Masterclass Lunch, Dinner',
        stay: 'Boutique Hotel Nairobi'
      },
      {
        day: 3,
        title: 'Nairobi Organic Farmers Market & Artisan Craft Tour',
        description: 'Visit an organic farm-to-table community garden and artisan craft market. Enjoy a farewell multi-course tasting menu featuring indigenous grains, cassava, and wild greens.',
        meals: 'Breakfast, Tasting Lunch',
        stay: 'Airport Drop-off'
      }
    ],
    inclusions: [
      'All food tastings, cooking classes, ingredients & beverages',
      'Coffee farm entry & professional barista cupping session',
      'Private air-conditioned city transport & guide',
      '2 Nights boutique hotel accommodation'
    ],
    exclusions: [
      'Alcoholic drinks beyond paired tastings',
      'Personal shopping at markets'
    ]
  },
  {
    id: 'rift-valley-nakuru-2day',
    title: '2-Day Great Rift Valley & Flamingo Sanctuary',
    tagline: 'Lake Nakuru rhino sanctuary, crater hikes, and Lake Naivasha boat safari',
    region: 'Great Rift Valley',
    experienceType: 'Wildlife',
    duration: '2 Days / 1 Night',
    durationDays: 2,
    groupSize: '2 - 6 Guests',
    physicalRating: 'Easy',
    bestTimeToVisit: 'Year-round',
    price: 'From $380 pp',
    priceNumber: 380,
    highlights: [
      'Rhino tracking at Lake Nakuru National Park (Black & White Rhinos)',
      'Boat safari on Lake Naivasha past hippo pods and fish eagles',
      'Walking safari among giraffes and zebras on Crescent Island',
      'Breathtaking Great Rift Valley Escarpment panorama'
    ],
    images: [
      'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1200&auto=format&fit=crop'
    ],
    overview: 'A quick yet packed getaway into Kenya’s Great Rift Valley. Discover endangered rhino species, millions of flamingos and waterbirds, and enjoy a unique walking safari where you can walk alongside wildlife on foot.',
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Lake Nakuru Game Drive',
        description: 'Depart Nairobi early morning through the Rift Valley to Lake Nakuru National Park. Game drive around the lake sanctuary spotting black and white rhinos, Rothschild giraffes, and tree-climbing lions.',
        meals: 'Lunch, Dinner',
        stay: 'Lake Nakuru Lodge / Sarova Lion Hill'
      },
      {
        day: 2,
        title: 'Lake Naivasha Boat Safari & Crescent Island Walk',
        description: 'Drive to Lake Naivasha for a freshwater boat ride. Land on Crescent Island Game Sanctuary for a guided walking safari among non-predatory wildlife before returning to Nairobi.',
        meals: 'Breakfast, Lunch',
        stay: 'Drop-off'
      }
    ],
    inclusions: [
      'Transport in 4x4 Safari vehicle',
      'Lake Nakuru Park fees & Naivasha boat safari fees',
      'Crescent Island sanctuary walking permit',
      '1 Night lodge stay with all meals'
    ],
    exclusions: [
      'Tips and personal items'
    ]
  }
];
