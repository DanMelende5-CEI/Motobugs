// productos.js
// Data file for the motorbike store. It only holds data and tiny helper functions.
// Load it with a normal script tag BEFORE your other scripts:
// <script src="productos.js"></script>
// All values below are fictional sample data, including prices and kilometers.

// Helper: every photo exists in three formats inside the media folder.
// Give it the file name WITHOUT the extension and it returns the three paths,
// ready for a <picture> element: <source> avif, <source> webp and <img> jpg.
const photo = (name) => ({
  avif: `media/${name}.avif`,
  webp: `media/${name}.webp`,
  jpg: `media/${name}.jpg`,
});

// Array that holds every bike. Each bike is one object.
const productos = [
  // ---------- 1 - Yamaha MT-07 (the first object has a comment on every line) ----------
  {
    id: 1, // unique number, used in the address: product.html?id=1
    name: "Yamaha MT-07", // name shown on the cards and on the product page
    brand: "Yamaha", // used by the brand filter
    type: "Naked", // used by the type filter and the category icons
    year: 2021, // year of first registration, stored as a number so it can be sorted
    km: 18500, // kilometers as a number (not text), so sorting works
    license: "A2", // driving license needed: "A1/B", "A2" or "A"
    price: 6490, // price in euros, stored as a number (no symbol, no commas)
    engineCc: 689, // engine size in cubic centimeters, shown in the specs table
    power: 73, // power in horsepower, shown in the specs table
    fuel: "Petrol", // fuel type, shown in the specs table
    color: "Blue", // color, shown in the specs table
    condition: "Good", // condition of the bike, shown in the specs table
    stock: 3, // units available; the product page can show "Only 3 left"
    image: photo("2025-Yamaha-MT07AS-EU-Ice_Storm-Studio-002-03"), // main photo: used on the card in the store grid
    gallery: [
      photo("2025-Yamaha-MT07AS-EU-Ice_Storm-Studio-002-03"),
      photo("2025-Yamaha-MT07AS-EU-Icon_Blue-Studio-002-03"),
      photo("2025-Yamaha-MT07AS-EU-Tech_Black-Studio-002-03"),
    ], // every photo of this bike, for the product page gallery
    description: "Lightweight and punchy twin, one of the most popular naked bikes for riders moving up to a bigger machine. One owner and full service history." // text shown on the product page
  },

  // ---------- 2 - Triumph Street Triple 765 RS ----------
  {
    id: 2,
    name: "Triumph Street Triple 765 RS",
    brand: "Triumph",
    type: "Naked",
    year: 2021,
    km: 16200,
    license: "A",
    price: 9490,
    engineCc: 765,
    power: 123,
    fuel: "Petrol",
    color: "Grey",
    condition: "Good",
    stock: 1,
    image: photo("005-639008828498344655-triumph-street-triple-765-rs"),
    gallery: [
      photo("005-639008828498344655-triumph-street-triple-765-rs"),
      photo("006-639008828499501835-triumph-street-triple-765-rs"),
    ],
    description: "A sharp three-cylinder naked with top-spec suspension and brakes. Quick, precise and full of character on every road."
  },

  // ---------- 3 - Kawasaki Z650 ----------
  {
    id: 3,
    name: "Kawasaki Z650",
    brand: "Kawasaki",
    type: "Naked",
    year: 2022,
    km: 9800,
    license: "A2",
    price: 6890,
    engineCc: 649,
    power: 68,
    fuel: "Petrol",
    color: "Green",
    condition: "Like new",
    stock: 1,
    image: photo("kawasaki650"),
    gallery: [photo("kawasaki650")],
    description: "Easy to ride, light and agile in the city. Recently serviced, with new tires and a very clean bodywork."
  },

  // ---------- 4 - Yamaha YZF-R6 ----------
  {
    id: 4,
    name: "Yamaha YZF-R6",
    brand: "Yamaha",
    type: "Sport",
    year: 2018,
    km: 21400,
    license: "A",
    price: 9990,
    engineCc: 599,
    power: 118,
    fuel: "Petrol",
    color: "Black",
    condition: "Good",
    stock: 1,
    image: photo("2018-Yamaha-YZF-R6-EU-Tech-Black-Studio-002"),
    gallery: [
      photo("2018-Yamaha-YZF-R6-EU-Tech-Black-Studio-002"),
      photo("2022-Yamaha-YZF600R6RCOMP-EU-Tech_Black"),
    ],
    description: "A race-bred supersport with a high-revving four-cylinder engine. Precise, light and made for track days."
  },

  // ---------- 5 - KTM 890 Duke R ----------
  {
    id: 5,
    name: "KTM 890 Duke R",
    brand: "KTM",
    type: "Naked",
    year: 2021,
    km: 12300,
    license: "A",
    price: 9290,
    engineCc: 889,
    power: 121,
    fuel: "Petrol",
    color: "Orange",
    condition: "Good",
    stock: 1,
    image: photo("890-DUKE-R"),
    gallery: [photo("890-DUKE-R"), photo("ktm-890-duke-r-frame")],
    description: "Aggressive parallel twin with a very light chassis and adjustable suspension. Pure fun on twisty roads."
  },

  // ---------- 6 - Ducati Panigale V4 S ----------
  {
    id: 6,
    name: "Ducati Panigale V4 S",
    brand: "Ducati",
    type: "Sport",
    year: 2020,
    km: 9600,
    license: "A",
    price: 21900,
    engineCc: 1103,
    power: 214,
    fuel: "Petrol",
    color: "Red",
    condition: "Good",
    stock: 1,
    image: photo("DucatiPanigalV4S"),
    gallery: [photo("DucatiPanigalV4S"), photo("lateral-panigale-v4")],
    description: "Italian superbike with a V4 engine and race-inspired electronics. For experienced riders who want maximum performance."
  },

  // ---------- 7 - BMW R 1250 GS (long name on purpose, used for the visual overflow bug) ----------
  {
    id: 7,
    name: "BMW R 1250 GS Adventure Edición 40 Aniversario",
    brand: "BMW",
    type: "Adventure",
    year: 2020,
    km: 28500,
    license: "A",
    price: 15990,
    engineCc: 1254,
    power: 136,
    fuel: "Petrol",
    color: "Yellow",
    condition: "Good",
    stock: 1,
    image: photo("BMW-R1250GS-Adventure-2019"),
    gallery: [
      photo("BMW-R1250GS-Adventure-2019"),
      photo("_data_cat_img_kit_r_1250_gs_lc_rad_23_jpg_rw_900"),
    ],
    description: "The reference adventure touring bike. Includes panniers, heated grips and a full service record. Ready for any long trip."
  },

  // ---------- 8 - Suzuki V-Strom 650 ----------
  {
    id: 8,
    name: "Suzuki V-Strom 650",
    brand: "Suzuki",
    type: "Adventure",
    year: 2019,
    km: 31000,
    license: "A2",
    price: 5990,
    engineCc: 645,
    power: 71,
    fuel: "Petrol",
    color: "Grey",
    condition: "Good",
    stock: 2,
    image: photo("SuzukiV-Strom650"),
    gallery: [photo("SuzukiV-Strom650"), photo("SuzukiV-Strom650-black")],
    description: "A reliable and comfortable all-rounder with a tall windscreen. Great value for commuting and touring."
  },

  // ---------- 9 - Honda Africa Twin Adventure Sports ----------
  {
    id: 9,
    name: "Honda Africa Twin Adventure Sports",
    brand: "Honda",
    type: "Adventure",
    year: 2021,
    km: 19800,
    license: "A",
    price: 13490,
    engineCc: 1084,
    power: 102,
    fuel: "Petrol",
    color: "Sand",
    condition: "Good",
    stock: 1,
    image: photo("uni-africa-relaunch-africa-uni-desert-sand"),
    gallery: [
      photo("uni-africa-relaunch-africa-uni-desert-sand"),
      photo("uni-africa-relaunch-africa-uni-rally-graphite"),
    ],
    description: "A big adventure twin with a large fuel tank and long-travel suspension. Just as happy on gravel tracks as on the motorway."
  },

  // ---------- 10 - Vespa GTS 300 ----------
  {
    id: 10,
    name: "Vespa GTS 300",
    brand: "Vespa",
    type: "Scooter",
    year: 2022,
    km: 5400,
    license: "A2",
    price: 4990,
    engineCc: 278,
    power: 24,
    fuel: "Petrol",
    color: "Mint green",
    condition: "Like new",
    stock: 2,
    image: photo("vespa-gts300-hpe-verdementa-vespacolombia-loscoches-2-e1712645411350.png"),
    gallery: [photo("vespa-gts300-hpe-verdementa-vespacolombia-loscoches-2-e1712645411350.png")],
    description: "The classic Italian scooter with its steel body and timeless style, now with enough power for the ring road."
  },

  // ---------- 11 - Honda Forza 125 ----------
  {
    id: 11,
    name: "Honda Forza 125",
    brand: "Honda",
    type: "Scooter",
    year: 2021,
    km: 11800,
    license: "A1/B",
    price: 3990,
    engineCc: 125,
    power: 15,
    fuel: "Petrol",
    color: "Grey",
    condition: "Good",
    stock: 3,
    image: photo("honda-forza-125"),
    gallery: [photo("honda-forza-125"), photo("honda-forza-125-black")],
    description: "A comfortable maxi-scooter with an adjustable windscreen and room for a full-face helmet under the seat."
  },

  // ---------- 12 - Yamaha NMAX 125 ----------
  {
    id: 12,
    name: "Yamaha NMAX 125",
    brand: "Yamaha",
    type: "Scooter",
    year: 2023,
    km: 3100,
    license: "A1/B",
    price: 3190,
    engineCc: 125,
    power: 12.2,
    fuel: "Petrol",
    color: "Matte grey",
    condition: "Like new",
    stock: 2,
    image: photo("2026-Yamaha-G125YM-EU-Crystal_Graphite-Studio-002-03"),
    gallery: [
      photo("2026-Yamaha-G125YM-EU-Crystal_Graphite-Studio-002-03"),
      photo("2026-Yamaha-G125YM-EU-Icon_Blue-360-Degrees-001-03"),
    ],
    description: "A modern urban scooter with large wheels for stability and a digital dashboard. Barely used."
  },

  // ---------- 13 - Royal Enfield Interceptor 650 ----------
  {
    id: 13,
    name: "Royal Enfield Interceptor 650",
    brand: "Royal Enfield",
    type: "Custom",
    year: 2022,
    km: 7900,
    license: "A2",
    price: 5990,
    engineCc: 648,
    power: 47,
    fuel: "Petrol",
    color: "Black and red",
    condition: "Good",
    stock: 2,
    image: photo("Royal-Enfield-Interceptor-650-black-red"),
    gallery: [
      photo("Royal-Enfield-Interceptor-650-black-red"),
      photo("Royal-Enfield-Interceptor-650-metal-green"),
      photo("Royal-Enfield-Interceptor-650-metal-white"),
    ],
    description: "A classic roadster with a smooth parallel twin and a retro look. Relaxed, simple and easy to love."
  },

  // ---------- 14 - Triumph Bonneville Bobber ----------
  {
    id: 14,
    name: "Triumph Bonneville Bobber",
    brand: "Triumph",
    type: "Custom",
    year: 2021,
    km: 8700,
    license: "A",
    price: 11990,
    engineCc: 1200,
    power: 77,
    fuel: "Petrol",
    color: "Matt graphite",
    condition: "Like new",
    stock: 1,
    image: photo("bonneville_bobber_my25_matt_graphite-matt_baja_orange_rhs_537px"),
    gallery: [photo("bonneville_bobber_my25_matt_graphite-matt_baja_orange_rhs_537px")],
    description: "A minimalist bobber with a floating single seat and a torquey twin engine. Built for relaxed rides with style."
  },

  // ---------- 15 - Harley-Davidson Iron 883 ----------
  {
    id: 15,
    name: "Harley-Davidson Iron 883",
    brand: "Harley-Davidson",
    type: "Custom",
    year: 2019,
    km: 15600,
    license: "A",
    price: 7990,
    engineCc: 883,
    power: 50,
    fuel: "Petrol",
    color: "Black",
    condition: "Good",
    stock: 1,
    image: photo("harley-davidson-iron-883"),
    gallery: [photo("harley-davidson-iron-883"), photo("004-637123572829856651")],
    description: "A dark, stripped-back cruiser with the classic V-twin sound. Low seat and easy handling in town."
  },

  // ---------- 16 - Husqvarna Svartpilen 401 ----------
  {
    id: 16,
    name: "Husqvarna Svartpilen 401",
    brand: "Husqvarna",
    type: "Naked",
    year: 2024,
    km: 2900,
    license: "A2",
    price: 5290,
    engineCc: 399,
    power: 45,
    fuel: "Petrol",
    color: "Silver",
    condition: "Like new",
    stock: 2,
    image: photo("HQV_SVARTPILEN-401-2025"),
    gallery: [photo("HQV_SVARTPILEN-401-2025"), photo("husqvarna_svartpilen_401")],
    description: "A light street scrambler with wide handlebars and chunky tires. Agile in the city and fun on dirt roads."
  }
];
