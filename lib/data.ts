import type { MenuItem, GalleryImage, HowItWorksStep, GoodForCard, Award } from "@/types";

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: 1,
    icon: "🐠",
    title: "Browse the Living Tanks",
    description:
      "Walk our first-floor aquarium gallery where 30+ types of live seafood — clams, lobsters, crabs, prawns, oysters and more — swim in crystal-clear tanks waiting to meet you.",
  },
  {
    step: 2,
    icon: "👆",
    title: "Pick Your Catch",
    description:
      "Point to exactly what catches your eye. Live Australian lobster? Mud crab? A dozen oysters? Your call — this is hands-on dining, the way fresh seafood was meant to be chosen.",
  },
  {
    step: 3,
    icon: "⚖️",
    title: "Weighed Right in Front of You",
    description:
      "Your selection is weighed tableside so you see exactly what you're getting — total transparency, zero guesswork on pricing.",
  },
  {
    step: 4,
    icon: "🔄",
    title: "Rides the Conveyor Belt",
    description:
      "Here's where it gets fun. Your live seafood travels via our signature conveyor belt system straight from the first-floor tanks down to the kitchen — a theatrical touch you won't find anywhere else in KL.",
  },
  {
    step: 5,
    icon: "👨‍🍳",
    title: "Cooked to Your Liking",
    description:
      "Our chefs — trained to award-winning standards — prepare your catch in your chosen style: golden garlic, chilli, buttermilk, XO sauce, steamed, or wok-tossed.",
  },
  {
    step: 6,
    icon: "🍽️",
    title: "Arrives at Your Table, Fresh",
    description:
      "Minutes later, a steaming, fragrant feast lands on your table. From tank to table, as fresh as it gets. Dig in — this one's going to take a while, and that's exactly the point.",
  },
];

export const menuItems: MenuItem[] = [
  // Live Seafood
  {
    id: "ls-1",
    name: "Live Australian Lobster",
    description: "Flown in live, cooked your way — golden garlic, fried chilli, or steamed with ginger.",
    price: "RM 298 / kg",
    isMarketPrice: true,
    isFavourite: true,
    imagePath: "/images/dishes/lobster.jpg",
    category: "live-seafood",
  },
  {
    id: "ls-2",
    name: "Indonesian Mud Crab",
    description: "Plump, meaty mud crabs from Indonesian waters — try them in claypot buttermilk.",
    price: "Market Price",
    isMarketPrice: true,
    isFavourite: true,
    imagePath: "/images/dishes/mud-crab.jpg",
    category: "live-seafood",
  },
  {
    id: "ls-3",
    name: "Fresh Canadian Oysters",
    description: "Ice-cold and briny straight from the tank — or stir-fried with XO sauce for a bolder kick.",
    price: "Market Price",
    isMarketPrice: true,
    isFavourite: true,
    imagePath: "/images/dishes/oysters.jpg",
    category: "live-seafood",
  },
  {
    id: "ls-4",
    name: "Tiger Prawns",
    description: "Sweet, firm tiger prawns from our live tanks — butter garlic or classic steamed.",
    price: "Market Price",
    isMarketPrice: true,
    imagePath: "/images/dishes/prawns.jpg",
    category: "live-seafood",
  },
  {
    id: "ls-5",
    name: "Live Clams",
    description: "Cockles and clams wok-tossed with spicy black bean sauce or light garlic oil.",
    price: "Market Price",
    isMarketPrice: true,
    imagePath: "/images/dishes/clams.jpg",
    category: "live-seafood",
  },
  {
    id: "ls-6",
    name: "Mantis Prawns",
    description: "Cracked and served with a drizzle of salted egg or simply steamed — a crowd favourite.",
    price: "Market Price",
    isMarketPrice: true,
    imagePath: "/images/dishes/mantis-prawns.jpg",
    category: "live-seafood",
  },
  // Fish
  {
    id: "f-1",
    name: "Wild Caught Bamboo Fish",
    description: "Freshwater bamboo fish, steamed whole with parsley garnish and a light soy drizzle.",
    price: "Market Price",
    isMarketPrice: true,
    isFavourite: true,
    imagePath: "/images/dishes/bamboo-fish.jpg",
    category: "fish",
  },
  {
    id: "f-2",
    name: "Steamed Garoupa",
    description: "Whole garoupa steamed with ginger and spring onion — silky flesh, pure flavour.",
    price: "Market Price",
    isMarketPrice: true,
    imagePath: "/images/dishes/garoupa.jpg",
    category: "fish",
  },
  {
    id: "f-3",
    name: "Deep-Fried Snapper",
    description: "Golden-fried red snapper with three-chilli sauce or sweet and sour.",
    price: "Market Price",
    isMarketPrice: true,
    imagePath: "/images/dishes/snapper.jpg",
    category: "fish",
  },
  // Claypot
  {
    id: "cp-1",
    name: "Claypot Buttermilk Crab",
    description: "Indonesian mud crab simmered in a rich, fragrant buttermilk curry sauce — the table favourite.",
    price: "Market Price",
    isMarketPrice: true,
    isFavourite: true,
    imagePath: "/images/dishes/claypot-crab.jpg",
    category: "claypot",
  },
  {
    id: "cp-2",
    name: "Lobster with Golden Garlic & Fried Chilli",
    description: "Australian lobster wok-tossed with crispy golden garlic and dried chilli — showy, fragrant, irresistible.",
    price: "Market Price",
    isMarketPrice: true,
    isFavourite: true,
    imagePath: "/images/dishes/lobster-garlic.jpg",
    category: "claypot",
  },
  {
    id: "cp-3",
    name: "Oysters with XO Sauce",
    description: "Plump oysters stir-fried with house-made XO sauce — savoury, slightly smoky, intensely flavourful.",
    price: "Market Price",
    isMarketPrice: true,
    isFavourite: true,
    imagePath: "/images/dishes/xo-oysters.jpg",
    category: "claypot",
  },
  {
    id: "cp-4",
    name: "Claypot Tofu with Crab",
    description: "Silken tofu braised with fresh crab meat in a light, aromatic broth.",
    price: "RM 42",
    imagePath: "/images/dishes/claypot-tofu.jpg",
    category: "claypot",
  },
  // Vegetables & Tofu
  {
    id: "vt-1",
    name: "Stir-Fried Kailan with Garlic",
    description: "Crisp Chinese broccoli wok-tossed with garlic and oyster sauce.",
    price: "RM 22",
    imagePath: "/images/dishes/kailan.jpg",
    category: "vegetables",
  },
  {
    id: "vt-2",
    name: "Bean Curd with Century Egg",
    description: "Chilled silken tofu and century egg with a house savoury dressing.",
    price: "RM 26",
    imagePath: "/images/dishes/beancurd.jpg",
    category: "vegetables",
  },
  {
    id: "vt-3",
    name: "Wok-Tossed Four Seasons Beans",
    description: "Long beans and sambal belachan — spicy, fragrant, perfectly charred.",
    price: "RM 24",
    imagePath: "/images/dishes/beans.jpg",
    category: "vegetables",
  },
  // Soups
  {
    id: "s-1",
    name: "Seafood Broth Soup",
    description: "A clear, comforting broth packed with fresh prawns, fish slices, and tofu.",
    price: "RM 38",
    imagePath: "/images/dishes/seafood-soup.jpg",
    category: "soups",
  },
  {
    id: "s-2",
    name: "Hot & Sour Crab Soup",
    description: "Crab meat in a tangy, peppery broth — great for warming up the table.",
    price: "RM 48",
    imagePath: "/images/dishes/crab-soup.jpg",
    category: "soups",
  },
  // Rice & Noodles
  {
    id: "rn-1",
    name: "Wok-Fried Hokkien Noodles",
    description: "Thick yellow noodles wok-fried with seafood and dark caramel soy — smoky and satisfying.",
    price: "RM 28",
    imagePath: "/images/dishes/hokkien-noodles.jpg",
    category: "rice-noodles",
  },
  {
    id: "rn-2",
    name: "Fried Rice with Salted Fish",
    description: "Fragrant wok-fried rice with diced salted fish, egg, and spring onion.",
    price: "RM 22",
    imagePath: "/images/dishes/fried-rice.jpg",
    category: "rice-noodles",
  },
  {
    id: "rn-3",
    name: "Steamed White Rice",
    description: "Perfectly steamed jasmine rice — the ideal companion to your seafood feast.",
    price: "RM 4 / pax",
    imagePath: "/images/dishes/rice.jpg",
    category: "rice-noodles",
  },
  // Desserts & Drinks
  {
    id: "dd-1",
    name: "Chilled Mango Pudding",
    description: "Classic Cantonese mango pudding — smooth, sweet, and refreshing.",
    price: "RM 12",
    imagePath: "/images/dishes/mango-pudding.jpg",
    category: "desserts-drinks",
  },
  {
    id: "dd-2",
    name: "Red Bean Soup",
    description: "Warm, lightly sweetened red bean soup to round off your feast.",
    price: "RM 10",
    imagePath: "/images/dishes/red-bean-soup.jpg",
    category: "desserts-drinks",
  },
  {
    id: "dd-3",
    name: "Fresh Lime Juice",
    description: "Cold-pressed lime juice — light and refreshing, perfect with seafood.",
    price: "RM 8",
    imagePath: "/images/dishes/lime-juice.jpg",
    category: "desserts-drinks",
  },
  {
    id: "dd-4",
    name: "Chinese Tea (Pot)",
    description: "A pot of fragrant jasmine or pu-erh tea for the table.",
    price: "RM 5 / pot",
    imagePath: "/images/dishes/tea.jpg",
    category: "desserts-drinks",
  },
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "/images/gallery/tanks-1.jpg", alt: "Live seafood tanks on the first floor", category: "tanks" },
  { id: "g2", src: "/images/gallery/tanks-2.jpg", alt: "Lobsters in crystal-clear display tanks", category: "tanks" },
  { id: "g3", src: "/images/gallery/conveyor-1.jpg", alt: "The conveyor belt system in action", category: "conveyor" },
  { id: "g4", src: "/images/gallery/conveyor-2.jpg", alt: "Seafood travelling from tanks to kitchen", category: "conveyor" },
  { id: "g5", src: "/images/gallery/dish-1.jpg", alt: "Whole Australian lobster with golden garlic", category: "dishes" },
  { id: "g6", src: "/images/gallery/dish-2.jpg", alt: "Claypot buttermilk crab", category: "dishes" },
  { id: "g7", src: "/images/gallery/dish-3.jpg", alt: "Fresh Canadian oysters on ice", category: "dishes" },
  { id: "g8", src: "/images/gallery/dish-4.jpg", alt: "Wild caught bamboo fish steamed with parsley", category: "dishes" },
  { id: "g9", src: "/images/gallery/dining-1.jpg", alt: "The bustling dining room at Oversea Seafood KL", category: "dining" },
  { id: "g10", src: "/images/gallery/dining-2.jpg", alt: "Family feast around a round table", category: "dining" },
  { id: "g11", src: "/images/gallery/dining-3.jpg", alt: "Couples enjoying a seafood dinner", category: "dining" },
  { id: "g12", src: "/images/gallery/dish-5.jpg", alt: "XO oysters stir-fried with house sauce", category: "dishes" },
];

export const awards: Award[] = [
  { title: "Asia's Finest Restaurants", body: "Recognised among the region's most celebrated dining establishments." },
  { title: "Greatest Table in Kuala Lumpur", body: "An industry accolade honouring culinary excellence and dining experience." },
  { title: "World Gold Kitchen Cooking Grand Competition", body: "Gold-level recognition for our chefs' skill and creativity." },
  { title: "World Chinese Cuisine Association", body: "Certified by the global authority on Chinese culinary arts." },
];

export const goodForCards: GoodForCard[] = [
  { icon: "👨‍👩‍👧‍👦", title: "Family Outings", description: "Kids go wide-eyed at the tanks. Adults go wide-eyed at the food. Everyone wins." },
  { icon: "💑", title: "Date Nights", description: "Picking your lobster together is surprisingly romantic. Trust us on this one." },
  { icon: "🥂", title: "Group Celebrations", description: "Big round tables, even bigger seafood spreads — built for 6 to 16 and everyone in between." },
  { icon: "⏳", title: "Long Leisurely Dinners", description: "Guests typically stay 2-4 hours. There's a lot to eat. Clear your evening." },
];

export const signatureDishes = menuItems.filter((item) => item.isFavourite);
