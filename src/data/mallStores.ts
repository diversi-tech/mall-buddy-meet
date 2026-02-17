export interface Store {
  id: string;
  name: string;
  logo: string;
  category: StoreCategory;
}

export type StoreCategory = 
  | "beauty"
  | "fashion"
  | "food"
  | "electronics"
  | "home"
  | "other";

export const CATEGORY_LABELS: Record<StoreCategory, string> = {
  beauty: "Beauty & Cosmetics",
  fashion: "Fashion",
  food: "Food & Drinks",
  electronics: "Electronics",
  home: "Home & Lifestyle",
  other: "Other",
};

export const CATEGORY_ORDER: StoreCategory[] = [
  "fashion",
  "beauty",
  "electronics",
  "food",
  "home",
  "other",
];

// Mall-specific store lists
export const MALL_STORES: Record<string, Store[]> = {
  "azrieli-tlv": [
    // Fashion
    { id: "zara-az", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "hm-az", name: "H&M", logo: "https://logo.clearbit.com/hm.com", category: "fashion" },
    { id: "mango-az", name: "Mango", logo: "https://logo.clearbit.com/mango.com", category: "fashion" },
    { id: "castro-az", name: "Castro", logo: "https://logo.clearbit.com/castro.com", category: "fashion" },
    { id: "golf-az", name: "Golf", logo: "https://logo.clearbit.com/golf.co.il", category: "fashion" },
    { id: "nike-az", name: "Nike", logo: "https://logo.clearbit.com/nike.com", category: "fashion" },
    { id: "adidas-az", name: "Adidas", logo: "https://logo.clearbit.com/adidas.com", category: "fashion" },
    // Beauty
    { id: "sephora-az", name: "Sephora", logo: "https://logo.clearbit.com/sephora.com", category: "beauty" },
    { id: "mac-az", name: "MAC", logo: "https://logo.clearbit.com/maccosmetics.com", category: "beauty" },
    { id: "kiehl-az", name: "Kiehl's", logo: "https://logo.clearbit.com/kiehls.com", category: "beauty" },
    { id: "lush-az", name: "Lush", logo: "https://logo.clearbit.com/lush.com", category: "beauty" },
    // Electronics
    { id: "apple-az", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "samsung-az", name: "Samsung", logo: "https://logo.clearbit.com/samsung.com", category: "electronics" },
    { id: "ivory-az", name: "iDigital", logo: "https://logo.clearbit.com/idigital.co.il", category: "electronics" },
    // Food
    { id: "aroma-az", name: "Aroma", logo: "https://logo.clearbit.com/aroma.co.il", category: "food" },
    { id: "starbucks-az", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
    { id: "mcdonalds-az", name: "McDonald's", logo: "https://logo.clearbit.com/mcdonalds.com", category: "food" },
    // Home
    { id: "ikea-az", name: "IKEA", logo: "https://logo.clearbit.com/ikea.com", category: "home" },
    { id: "fox-home-az", name: "Fox Home", logo: "https://logo.clearbit.com/foxgroup.co.il", category: "home" },
    // Other
    { id: "lego-az", name: "Lego", logo: "https://logo.clearbit.com/lego.com", category: "other" },
    { id: "toys-az", name: "Toys R Us", logo: "https://logo.clearbit.com/toysrus.com", category: "other" },
  ],
  "dizengoff-center": [
    // Fashion
    { id: "uniqlo-dc", name: "Uniqlo", logo: "https://logo.clearbit.com/uniqlo.com", category: "fashion" },
    { id: "pull-bear-dc", name: "Pull & Bear", logo: "https://logo.clearbit.com/pullandbear.com", category: "fashion" },
    { id: "bershka-dc", name: "Bershka", logo: "https://logo.clearbit.com/bershka.com", category: "fashion" },
    { id: "renuar-dc", name: "Renuar", logo: "https://logo.clearbit.com/renuar.co.il", category: "fashion" },
    // Beauty
    { id: "body-shop-dc", name: "The Body Shop", logo: "https://logo.clearbit.com/thebodyshop.com", category: "beauty" },
    { id: "super-pharm-dc", name: "Super-Pharm", logo: "https://logo.clearbit.com/super-pharm.co.il", category: "beauty" },
    // Food
    { id: "cafe-cafe-dc", name: "Cafe Cafe", logo: "https://logo.clearbit.com/cafecafe.co.il", category: "food" },
    { id: "burger-king-dc", name: "Burger King", logo: "https://logo.clearbit.com/burgerking.com", category: "food" },
    // Electronics
    { id: "bug-dc", name: "Bug", logo: "https://logo.clearbit.com/bug.co.il", category: "electronics" },
    // Other
    { id: "ace-dc", name: "ACE", logo: "https://logo.clearbit.com/ace.co.il", category: "other" },
  ],
  "ramat-aviv": [
    // Fashion
    { id: "zara-ra", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "massimo-ra", name: "Massimo Dutti", logo: "https://logo.clearbit.com/massimodutti.com", category: "fashion" },
    { id: "cos-ra", name: "COS", logo: "https://logo.clearbit.com/cosstores.com", category: "fashion" },
    // Beauty
    { id: "sephora-ra", name: "Sephora", logo: "https://logo.clearbit.com/sephora.com", category: "beauty" },
    { id: "chanel-ra", name: "Chanel", logo: "https://logo.clearbit.com/chanel.com", category: "beauty" },
    // Electronics
    { id: "apple-ra", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    // Food
    { id: "landwer-ra", name: "Landwer", logo: "https://logo.clearbit.com/landwer.co.il", category: "food" },
    // Home
    { id: "zara-home-ra", name: "Zara Home", logo: "https://logo.clearbit.com/zarahome.com", category: "home" },
  ],
  "grand-canyon": [
    // Fashion
    { id: "hm-gc", name: "H&M", logo: "https://logo.clearbit.com/hm.com", category: "fashion" },
    { id: "fox-gc", name: "Fox", logo: "https://logo.clearbit.com/foxgroup.co.il", category: "fashion" },
    { id: "american-eagle-gc", name: "American Eagle", logo: "https://logo.clearbit.com/ae.com", category: "fashion" },
    // Beauty
    { id: "bath-body-gc", name: "Bath & Body Works", logo: "https://logo.clearbit.com/bathandbodyworks.com", category: "beauty" },
    // Electronics
    { id: "ksp-gc", name: "KSP", logo: "https://logo.clearbit.com/ksp.co.il", category: "electronics" },
    // Food
    { id: "coffeeshop-gc", name: "Coffee Shop", logo: "https://logo.clearbit.com/coffeeshop.co.il", category: "food" },
    { id: "pizza-hut-gc", name: "Pizza Hut", logo: "https://logo.clearbit.com/pizzahut.com", category: "food" },
    // Home
    { id: "termix-gc", name: "Termix", logo: "https://logo.clearbit.com/termix.co.il", category: "home" },
    // Other
    { id: "toys-gc", name: "Toys R Us", logo: "https://logo.clearbit.com/toysrus.com", category: "other" },
  ],
  // Default/demo mall
  "westfield": [
    { id: "nike-wf", name: "Nike", logo: "https://logo.clearbit.com/nike.com", category: "fashion" },
    { id: "zara-wf", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "hm-wf", name: "H&M", logo: "https://logo.clearbit.com/hm.com", category: "fashion" },
    { id: "adidas-wf", name: "Adidas", logo: "https://logo.clearbit.com/adidas.com", category: "fashion" },
    { id: "uniqlo-wf", name: "Uniqlo", logo: "https://logo.clearbit.com/uniqlo.com", category: "fashion" },
    { id: "gap-wf", name: "Gap", logo: "https://logo.clearbit.com/gap.com", category: "fashion" },
    { id: "sephora-wf", name: "Sephora", logo: "https://logo.clearbit.com/sephora.com", category: "beauty" },
    { id: "mac-wf", name: "MAC", logo: "https://logo.clearbit.com/maccosmetics.com", category: "beauty" },
    { id: "lush-wf", name: "Lush", logo: "https://logo.clearbit.com/lush.com", category: "beauty" },
    { id: "bath-body-wf", name: "Bath & Body Works", logo: "https://logo.clearbit.com/bathandbodyworks.com", category: "beauty" },
    { id: "apple-wf", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "samsung-wf", name: "Samsung", logo: "https://logo.clearbit.com/samsung.com", category: "electronics" },
    { id: "best-buy-wf", name: "Best Buy", logo: "https://logo.clearbit.com/bestbuy.com", category: "electronics" },
    { id: "starbucks-wf", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
    { id: "mcdonalds-wf", name: "McDonald's", logo: "https://logo.clearbit.com/mcdonalds.com", category: "food" },
    { id: "subway-wf", name: "Subway", logo: "https://logo.clearbit.com/subway.com", category: "food" },
    { id: "ikea-wf", name: "IKEA", logo: "https://logo.clearbit.com/ikea.com", category: "home" },
    { id: "williams-wf", name: "Williams Sonoma", logo: "https://logo.clearbit.com/williams-sonoma.com", category: "home" },
    { id: "lego-wf", name: "Lego", logo: "https://logo.clearbit.com/lego.com", category: "other" },
    { id: "gamestop-wf", name: "GameStop", logo: "https://logo.clearbit.com/gamestop.com", category: "other" },
  ],
  // US malls
  "westfield-century": [
    { id: "nike-wc", name: "Nike", logo: "https://logo.clearbit.com/nike.com", category: "fashion" },
    { id: "zara-wc", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "nordstrom-wc", name: "Nordstrom", logo: "https://logo.clearbit.com/nordstrom.com", category: "fashion" },
    { id: "apple-wc", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "tesla-wc", name: "Tesla", logo: "https://logo.clearbit.com/tesla.com", category: "electronics" },
    { id: "sephora-wc", name: "Sephora", logo: "https://logo.clearbit.com/sephora.com", category: "beauty" },
    { id: "starbucks-wc", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
    { id: "eataly-wc", name: "Eataly", logo: "https://logo.clearbit.com/eataly.com", category: "food" },
  ],
  "beverly-center": [
    { id: "gucci-bc", name: "Gucci", logo: "https://logo.clearbit.com/gucci.com", category: "fashion" },
    { id: "prada-bc", name: "Prada", logo: "https://logo.clearbit.com/prada.com", category: "fashion" },
    { id: "dior-bc", name: "Dior", logo: "https://logo.clearbit.com/dior.com", category: "beauty" },
    { id: "apple-bc", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "starbucks-bc", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
  ],
  "westfield-wtc": [
    { id: "apple-wtc", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "hm-wtc", name: "H&M", logo: "https://logo.clearbit.com/hm.com", category: "fashion" },
    { id: "sephora-wtc", name: "Sephora", logo: "https://logo.clearbit.com/sephora.com", category: "beauty" },
    { id: "starbucks-wtc", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
  ],
  "hudson-yards": [
    { id: "nike-hy", name: "Nike", logo: "https://logo.clearbit.com/nike.com", category: "fashion" },
    { id: "zara-hy", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "dior-hy", name: "Dior", logo: "https://logo.clearbit.com/dior.com", category: "beauty" },
    { id: "apple-hy", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "starbucks-hy", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
    { id: "ikea-hy", name: "IKEA", logo: "https://logo.clearbit.com/ikea.com", category: "home" },
  ],
  "aventura-mall": [
    { id: "nike-av", name: "Nike", logo: "https://logo.clearbit.com/nike.com", category: "fashion" },
    { id: "zara-av", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "apple-av", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "sephora-av", name: "Sephora", logo: "https://logo.clearbit.com/sephora.com", category: "beauty" },
    { id: "starbucks-av", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
  ],
  // UK
  "westfield-london": [
    { id: "nike-wl", name: "Nike", logo: "https://logo.clearbit.com/nike.com", category: "fashion" },
    { id: "zara-wl", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "primark-wl", name: "Primark", logo: "https://logo.clearbit.com/primark.com", category: "fashion" },
    { id: "apple-wl", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "lush-wl", name: "Lush", logo: "https://logo.clearbit.com/lush.com", category: "beauty" },
    { id: "starbucks-wl", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
  ],
  "westfield-stratford": [
    { id: "hm-ws", name: "H&M", logo: "https://logo.clearbit.com/hm.com", category: "fashion" },
    { id: "uniqlo-ws", name: "Uniqlo", logo: "https://logo.clearbit.com/uniqlo.com", category: "fashion" },
    { id: "samsung-ws", name: "Samsung", logo: "https://logo.clearbit.com/samsung.com", category: "electronics" },
    { id: "body-shop-ws", name: "The Body Shop", logo: "https://logo.clearbit.com/thebodyshop.com", category: "beauty" },
    { id: "starbucks-ws", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
  ],
  // Germany
  "mall-of-berlin": [
    { id: "zara-mb", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "hm-mb", name: "H&M", logo: "https://logo.clearbit.com/hm.com", category: "fashion" },
    { id: "apple-mb", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "sephora-mb", name: "Sephora", logo: "https://logo.clearbit.com/sephora.com", category: "beauty" },
    { id: "starbucks-mb", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
  ],
  // UAE
  "dubai-mall": [
    { id: "gucci-dm", name: "Gucci", logo: "https://logo.clearbit.com/gucci.com", category: "fashion" },
    { id: "zara-dm", name: "Zara", logo: "https://logo.clearbit.com/zara.com", category: "fashion" },
    { id: "apple-dm", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "samsung-dm", name: "Samsung", logo: "https://logo.clearbit.com/samsung.com", category: "electronics" },
    { id: "sephora-dm", name: "Sephora", logo: "https://logo.clearbit.com/sephora.com", category: "beauty" },
    { id: "starbucks-dm", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
    { id: "ikea-dm", name: "IKEA", logo: "https://logo.clearbit.com/ikea.com", category: "home" },
  ],
  "mall-of-emirates": [
    { id: "nike-me", name: "Nike", logo: "https://logo.clearbit.com/nike.com", category: "fashion" },
    { id: "hm-me", name: "H&M", logo: "https://logo.clearbit.com/hm.com", category: "fashion" },
    { id: "apple-me", name: "Apple", logo: "https://logo.clearbit.com/apple.com", category: "electronics" },
    { id: "mac-me", name: "MAC", logo: "https://logo.clearbit.com/maccosmetics.com", category: "beauty" },
    { id: "starbucks-me", name: "Starbucks", logo: "https://logo.clearbit.com/starbucks.com", category: "food" },
  ],
};

// Get stores for a specific mall
export const getStoresForMall = (mallId: string): Store[] => {
  return MALL_STORES[mallId] || MALL_STORES["westfield"];
};

// Get stores grouped by category
export const getStoresByCategory = (mallId: string): Record<StoreCategory, Store[]> => {
  const stores = getStoresForMall(mallId);
  const grouped: Record<StoreCategory, Store[]> = {
    beauty: [],
    fashion: [],
    food: [],
    electronics: [],
    home: [],
    other: [],
  };
  
  stores.forEach((store) => {
    grouped[store.category].push(store);
  });
  
  return grouped;
};

// Search stores within a mall
export const searchStores = (mallId: string, query: string): Store[] => {
  const stores = getStoresForMall(mallId);
  const normalizedQuery = query.toLowerCase().trim();
  
  if (!normalizedQuery) return stores;
  
  return stores.filter((store) =>
    store.name.toLowerCase().includes(normalizedQuery)
  );
};
