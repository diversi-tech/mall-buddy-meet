/**
 * Mock database — single source of truth for all entity data.
 * Structured relationally: Country → City → Mall → Store.
 * Replace this file with real API calls when migrating to a backend.
 */

import type { Country, City, Mall, Store } from "./types";

// ─── Countries ───────────────────────────────────────────────

export const countries: Country[] = [
  { id: "country-il", name: "Israel", flag: "🇮🇱" },
  { id: "country-us", name: "United States", flag: "🇺🇸" },
  { id: "country-gb", name: "United Kingdom", flag: "🇬🇧" },
  { id: "country-de", name: "Germany", flag: "🇩🇪" },
  { id: "country-ae", name: "United Arab Emirates", flag: "🇦🇪" },
];

// ─── Cities ──────────────────────────────────────────────────

export const cities: City[] = [
  { id: "city-tlv", name: "Tel Aviv", countryId: "country-il" },
  { id: "city-haifa", name: "Haifa", countryId: "country-il" },
  { id: "city-la", name: "Los Angeles", countryId: "country-us" },
  { id: "city-ny", name: "New York", countryId: "country-us" },
  { id: "city-miami", name: "Miami", countryId: "country-us" },
  { id: "city-london", name: "London", countryId: "country-gb" },
  { id: "city-berlin", name: "Berlin", countryId: "country-de" },
  { id: "city-dubai", name: "Dubai", countryId: "country-ae" },
];

// ─── Malls ───────────────────────────────────────────────────

export const malls: Mall[] = [
  // Israel – Tel Aviv
  { id: "azrieli-tlv", name: "Azrieli Mall", cityId: "city-tlv", countryId: "country-il", latitude: 32.0749, longitude: 34.7919, radius: 300 },
  { id: "dizengoff-center", name: "Dizengoff Center", cityId: "city-tlv", countryId: "country-il", latitude: 32.0772, longitude: 34.7740, radius: 250 },
  { id: "ramat-aviv", name: "Ramat Aviv Mall", cityId: "city-tlv", countryId: "country-il", latitude: 32.1133, longitude: 34.8044, radius: 200 },
  // Israel – Haifa
  { id: "grand-canyon", name: "Grand Canyon", cityId: "city-haifa", countryId: "country-il", latitude: 32.7922, longitude: 35.0418, radius: 350 },
  // US – LA
  { id: "westfield-century", name: "Westfield Century City", cityId: "city-la", countryId: "country-us", latitude: 34.0575, longitude: -118.4175, radius: 400 },
  { id: "beverly-center", name: "Beverly Center", cityId: "city-la", countryId: "country-us", latitude: 34.0761, longitude: -118.3617, radius: 300 },
  // US – NY
  { id: "westfield-wtc", name: "Westfield World Trade Center", cityId: "city-ny", countryId: "country-us", latitude: 40.7127, longitude: -74.0134, radius: 250 },
  { id: "hudson-yards", name: "Hudson Yards", cityId: "city-ny", countryId: "country-us", latitude: 40.7539, longitude: -74.0014, radius: 300 },
  // US – Miami
  { id: "aventura-mall", name: "Aventura Mall", cityId: "city-miami", countryId: "country-us", latitude: 25.9566, longitude: -80.1414, radius: 400 },
  // UK – London
  { id: "westfield-london", name: "Westfield London", cityId: "city-london", countryId: "country-gb", latitude: 51.5074, longitude: -0.2215, radius: 350 },
  { id: "westfield-stratford", name: "Westfield Stratford City", cityId: "city-london", countryId: "country-gb", latitude: 51.5433, longitude: -0.0059, radius: 400 },
  // Germany – Berlin
  { id: "mall-of-berlin", name: "Mall of Berlin", cityId: "city-berlin", countryId: "country-de", latitude: 52.5096, longitude: 13.3761, radius: 300 },
  // UAE – Dubai
  { id: "dubai-mall", name: "The Dubai Mall", cityId: "city-dubai", countryId: "country-ae", latitude: 25.1972, longitude: 55.2744, radius: 500 },
  { id: "mall-of-emirates", name: "Mall of the Emirates", cityId: "city-dubai", countryId: "country-ae", latitude: 25.1181, longitude: 55.2006, radius: 400 },
  // Demo/default
  { id: "westfield", name: "Westfield Mall", cityId: "city-la", countryId: "country-us", latitude: 32.0850, longitude: 34.7800, radius: 300 },
];

// ─── Stores ──────────────────────────────────────────────────

const s = (id: string, name: string, logo: string, category: Store["category"], mallId: string): Store => ({
  id, name, logo, category, mallId,
});

const logo = (domain: string) => `https://logo.clearbit.com/${domain}`;

export const stores: Store[] = [
  // ── Azrieli TLV ──
  s("zara-az", "Zara", logo("zara.com"), "fashion", "azrieli-tlv"),
  s("hm-az", "H&M", logo("hm.com"), "fashion", "azrieli-tlv"),
  s("mango-az", "Mango", logo("mango.com"), "fashion", "azrieli-tlv"),
  s("castro-az", "Castro", logo("castro.com"), "fashion", "azrieli-tlv"),
  s("golf-az", "Golf", logo("golf.co.il"), "fashion", "azrieli-tlv"),
  s("nike-az", "Nike", logo("nike.com"), "fashion", "azrieli-tlv"),
  s("adidas-az", "Adidas", logo("adidas.com"), "fashion", "azrieli-tlv"),
  s("sephora-az", "Sephora", logo("sephora.com"), "beauty", "azrieli-tlv"),
  s("mac-az", "MAC", logo("maccosmetics.com"), "beauty", "azrieli-tlv"),
  s("kiehl-az", "Kiehl's", logo("kiehls.com"), "beauty", "azrieli-tlv"),
  s("lush-az", "Lush", logo("lush.com"), "beauty", "azrieli-tlv"),
  s("apple-az", "Apple", logo("apple.com"), "electronics", "azrieli-tlv"),
  s("samsung-az", "Samsung", logo("samsung.com"), "electronics", "azrieli-tlv"),
  s("ivory-az", "iDigital", logo("idigital.co.il"), "electronics", "azrieli-tlv"),
  s("aroma-az", "Aroma", logo("aroma.co.il"), "food", "azrieli-tlv"),
  s("starbucks-az", "Starbucks", logo("starbucks.com"), "food", "azrieli-tlv"),
  s("mcdonalds-az", "McDonald's", logo("mcdonalds.com"), "food", "azrieli-tlv"),
  s("ikea-az", "IKEA", logo("ikea.com"), "home", "azrieli-tlv"),
  s("fox-home-az", "Fox Home", logo("foxgroup.co.il"), "home", "azrieli-tlv"),
  s("lego-az", "Lego", logo("lego.com"), "other", "azrieli-tlv"),
  s("toys-az", "Toys R Us", logo("toysrus.com"), "other", "azrieli-tlv"),

  // ── Dizengoff Center ──
  s("uniqlo-dc", "Uniqlo", logo("uniqlo.com"), "fashion", "dizengoff-center"),
  s("pull-bear-dc", "Pull & Bear", logo("pullandbear.com"), "fashion", "dizengoff-center"),
  s("bershka-dc", "Bershka", logo("bershka.com"), "fashion", "dizengoff-center"),
  s("renuar-dc", "Renuar", logo("renuar.co.il"), "fashion", "dizengoff-center"),
  s("body-shop-dc", "The Body Shop", logo("thebodyshop.com"), "beauty", "dizengoff-center"),
  s("super-pharm-dc", "Super-Pharm", logo("super-pharm.co.il"), "beauty", "dizengoff-center"),
  s("cafe-cafe-dc", "Cafe Cafe", logo("cafecafe.co.il"), "food", "dizengoff-center"),
  s("burger-king-dc", "Burger King", logo("burgerking.com"), "food", "dizengoff-center"),
  s("bug-dc", "Bug", logo("bug.co.il"), "electronics", "dizengoff-center"),
  s("ace-dc", "ACE", logo("ace.co.il"), "other", "dizengoff-center"),

  // ── Ramat Aviv ──
  s("zara-ra", "Zara", logo("zara.com"), "fashion", "ramat-aviv"),
  s("massimo-ra", "Massimo Dutti", logo("massimodutti.com"), "fashion", "ramat-aviv"),
  s("cos-ra", "COS", logo("cosstores.com"), "fashion", "ramat-aviv"),
  s("sephora-ra", "Sephora", logo("sephora.com"), "beauty", "ramat-aviv"),
  s("chanel-ra", "Chanel", logo("chanel.com"), "beauty", "ramat-aviv"),
  s("apple-ra", "Apple", logo("apple.com"), "electronics", "ramat-aviv"),
  s("landwer-ra", "Landwer", logo("landwer.co.il"), "food", "ramat-aviv"),
  s("zara-home-ra", "Zara Home", logo("zarahome.com"), "home", "ramat-aviv"),

  // ── Grand Canyon Haifa ──
  s("hm-gc", "H&M", logo("hm.com"), "fashion", "grand-canyon"),
  s("fox-gc", "Fox", logo("foxgroup.co.il"), "fashion", "grand-canyon"),
  s("american-eagle-gc", "American Eagle", logo("ae.com"), "fashion", "grand-canyon"),
  s("bath-body-gc", "Bath & Body Works", logo("bathandbodyworks.com"), "beauty", "grand-canyon"),
  s("ksp-gc", "KSP", logo("ksp.co.il"), "electronics", "grand-canyon"),
  s("coffeeshop-gc", "Coffee Shop", logo("coffeeshop.co.il"), "food", "grand-canyon"),
  s("pizza-hut-gc", "Pizza Hut", logo("pizzahut.com"), "food", "grand-canyon"),
  s("termix-gc", "Termix", logo("termix.co.il"), "home", "grand-canyon"),
  s("toys-gc", "Toys R Us", logo("toysrus.com"), "other", "grand-canyon"),

  // ── Westfield (demo) ──
  s("nike-wf", "Nike", logo("nike.com"), "fashion", "westfield"),
  s("zara-wf", "Zara", logo("zara.com"), "fashion", "westfield"),
  s("hm-wf", "H&M", logo("hm.com"), "fashion", "westfield"),
  s("adidas-wf", "Adidas", logo("adidas.com"), "fashion", "westfield"),
  s("uniqlo-wf", "Uniqlo", logo("uniqlo.com"), "fashion", "westfield"),
  s("gap-wf", "Gap", logo("gap.com"), "fashion", "westfield"),
  s("sephora-wf", "Sephora", logo("sephora.com"), "beauty", "westfield"),
  s("mac-wf", "MAC", logo("maccosmetics.com"), "beauty", "westfield"),
  s("lush-wf", "Lush", logo("lush.com"), "beauty", "westfield"),
  s("bath-body-wf", "Bath & Body Works", logo("bathandbodyworks.com"), "beauty", "westfield"),
  s("apple-wf", "Apple", logo("apple.com"), "electronics", "westfield"),
  s("samsung-wf", "Samsung", logo("samsung.com"), "electronics", "westfield"),
  s("best-buy-wf", "Best Buy", logo("bestbuy.com"), "electronics", "westfield"),
  s("starbucks-wf", "Starbucks", logo("starbucks.com"), "food", "westfield"),
  s("mcdonalds-wf", "McDonald's", logo("mcdonalds.com"), "food", "westfield"),
  s("subway-wf", "Subway", logo("subway.com"), "food", "westfield"),
  s("ikea-wf", "IKEA", logo("ikea.com"), "home", "westfield"),
  s("williams-wf", "Williams Sonoma", logo("williams-sonoma.com"), "home", "westfield"),
  s("lego-wf", "Lego", logo("lego.com"), "other", "westfield"),
  s("gamestop-wf", "GameStop", logo("gamestop.com"), "other", "westfield"),

  // ── Westfield Century City ──
  s("nike-wc", "Nike", logo("nike.com"), "fashion", "westfield-century"),
  s("zara-wc", "Zara", logo("zara.com"), "fashion", "westfield-century"),
  s("nordstrom-wc", "Nordstrom", logo("nordstrom.com"), "fashion", "westfield-century"),
  s("apple-wc", "Apple", logo("apple.com"), "electronics", "westfield-century"),
  s("tesla-wc", "Tesla", logo("tesla.com"), "electronics", "westfield-century"),
  s("sephora-wc", "Sephora", logo("sephora.com"), "beauty", "westfield-century"),
  s("starbucks-wc", "Starbucks", logo("starbucks.com"), "food", "westfield-century"),
  s("eataly-wc", "Eataly", logo("eataly.com"), "food", "westfield-century"),

  // ── Beverly Center ──
  s("gucci-bc", "Gucci", logo("gucci.com"), "fashion", "beverly-center"),
  s("prada-bc", "Prada", logo("prada.com"), "fashion", "beverly-center"),
  s("dior-bc", "Dior", logo("dior.com"), "beauty", "beverly-center"),
  s("apple-bc", "Apple", logo("apple.com"), "electronics", "beverly-center"),
  s("starbucks-bc", "Starbucks", logo("starbucks.com"), "food", "beverly-center"),

  // ── Westfield WTC ──
  s("apple-wtc", "Apple", logo("apple.com"), "electronics", "westfield-wtc"),
  s("hm-wtc", "H&M", logo("hm.com"), "fashion", "westfield-wtc"),
  s("sephora-wtc", "Sephora", logo("sephora.com"), "beauty", "westfield-wtc"),
  s("starbucks-wtc", "Starbucks", logo("starbucks.com"), "food", "westfield-wtc"),

  // ── Hudson Yards ──
  s("nike-hy", "Nike", logo("nike.com"), "fashion", "hudson-yards"),
  s("zara-hy", "Zara", logo("zara.com"), "fashion", "hudson-yards"),
  s("dior-hy", "Dior", logo("dior.com"), "beauty", "hudson-yards"),
  s("apple-hy", "Apple", logo("apple.com"), "electronics", "hudson-yards"),
  s("starbucks-hy", "Starbucks", logo("starbucks.com"), "food", "hudson-yards"),
  s("ikea-hy", "IKEA", logo("ikea.com"), "home", "hudson-yards"),

  // ── Aventura Mall ──
  s("nike-av", "Nike", logo("nike.com"), "fashion", "aventura-mall"),
  s("zara-av", "Zara", logo("zara.com"), "fashion", "aventura-mall"),
  s("apple-av", "Apple", logo("apple.com"), "electronics", "aventura-mall"),
  s("sephora-av", "Sephora", logo("sephora.com"), "beauty", "aventura-mall"),
  s("starbucks-av", "Starbucks", logo("starbucks.com"), "food", "aventura-mall"),

  // ── Westfield London ──
  s("nike-wl", "Nike", logo("nike.com"), "fashion", "westfield-london"),
  s("zara-wl", "Zara", logo("zara.com"), "fashion", "westfield-london"),
  s("primark-wl", "Primark", logo("primark.com"), "fashion", "westfield-london"),
  s("apple-wl", "Apple", logo("apple.com"), "electronics", "westfield-london"),
  s("lush-wl", "Lush", logo("lush.com"), "beauty", "westfield-london"),
  s("starbucks-wl", "Starbucks", logo("starbucks.com"), "food", "westfield-london"),

  // ── Westfield Stratford ──
  s("hm-ws", "H&M", logo("hm.com"), "fashion", "westfield-stratford"),
  s("uniqlo-ws", "Uniqlo", logo("uniqlo.com"), "fashion", "westfield-stratford"),
  s("samsung-ws", "Samsung", logo("samsung.com"), "electronics", "westfield-stratford"),
  s("body-shop-ws", "The Body Shop", logo("thebodyshop.com"), "beauty", "westfield-stratford"),
  s("starbucks-ws", "Starbucks", logo("starbucks.com"), "food", "westfield-stratford"),

  // ── Mall of Berlin ──
  s("zara-mb", "Zara", logo("zara.com"), "fashion", "mall-of-berlin"),
  s("hm-mb", "H&M", logo("hm.com"), "fashion", "mall-of-berlin"),
  s("apple-mb", "Apple", logo("apple.com"), "electronics", "mall-of-berlin"),
  s("sephora-mb", "Sephora", logo("sephora.com"), "beauty", "mall-of-berlin"),
  s("starbucks-mb", "Starbucks", logo("starbucks.com"), "food", "mall-of-berlin"),

  // ── Dubai Mall ──
  s("gucci-dm", "Gucci", logo("gucci.com"), "fashion", "dubai-mall"),
  s("zara-dm", "Zara", logo("zara.com"), "fashion", "dubai-mall"),
  s("apple-dm", "Apple", logo("apple.com"), "electronics", "dubai-mall"),
  s("samsung-dm", "Samsung", logo("samsung.com"), "electronics", "dubai-mall"),
  s("sephora-dm", "Sephora", logo("sephora.com"), "beauty", "dubai-mall"),
  s("starbucks-dm", "Starbucks", logo("starbucks.com"), "food", "dubai-mall"),
  s("ikea-dm", "IKEA", logo("ikea.com"), "home", "dubai-mall"),

  // ── Mall of the Emirates ──
  s("nike-me", "Nike", logo("nike.com"), "fashion", "mall-of-emirates"),
  s("hm-me", "H&M", logo("hm.com"), "fashion", "mall-of-emirates"),
  s("apple-me", "Apple", logo("apple.com"), "electronics", "mall-of-emirates"),
  s("mac-me", "MAC", logo("maccosmetics.com"), "beauty", "mall-of-emirates"),
  s("starbucks-me", "Starbucks", logo("starbucks.com"), "food", "mall-of-emirates"),
];
