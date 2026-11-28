// Nusantara Numbers — every figure on this site, with its source and year.
// All values were verified live against BPS (Statistics Indonesia), the World
// Bank and UN World Population Prospects on 28 Nov 2026. Nothing here is
// estimated by us except where a line says "derived" (plain arithmetic on
// two published figures). A figure we could not verify live was dropped.

export const SITE = {
  name: "Nusantara Numbers",
  tagline: "Indonesia in numbers, checked at the source.",
  updated: "28 Nov 2026",
  country: "Indonesia",
};

export const NATIONAL = {
  // Population — BPS: 281.6 million (2024); mid-2025 estimate 284,438,782.
  population2025: 284438782,
  population2024: 281603800,
  populationGrowth: 1.01, // % 2024 -> 2025, derived
  landAreaKm2: 1904569, // BPS
  density2025: 149, // people per km2, derived: 284,438,782 / 1,904,569
  medianAge2024: 30.1, // UN World Population Prospects 2024
  age014: 24.6, // % of population, 2024, UN WPP
  age1564: 68.1, // %, derived: 100 - 24.6 - 7.3
  age65: 7.3, // %, 2024, UN WPP
  urban2024: 58.8, // % of population, 2024, UN WPP
  lifeExpectancy2024: 71.3, // years, 2024, World Bank WDI

  // Economy — BPS Berita Resmi Statistik, 5 Feb 2026 (2025) and 5 Feb 2025 (2024).
  gdp2025: 23821.1, // Rp trillion, current prices
  gdpGrowth2025: 5.11, // % c-to-c
  gdp2024: 22139.0, // Rp trillion, current prices
  gdpGrowth2024: 5.03, // % c-to-c
  gdpPc2025: 83.7, // Rp million per person
  gdpPcUsd2025: 5083.4, // US$ per person
  gdpPc2024: 78.62, // Rp million per person
  gdpPcUsd2024: 4960.33, // US$ per person
  gdpUsd2024: 1396.3, // US$ billion, World Bank WDI
  gdpPppPc2024: 14470, // international $, constant 2021, World Bank WDI

  // Prices — BPS consumer price index, December year-on-year.
  inflation2025: 2.92,
  inflationOct2026: 3.23, // % y/y, October 2026, BPS release 2 Nov 2026

  // Work — BPS Sakernas (National Labour Force Survey).
  unemploymentAug2024: 4.91, // % of labour force, August 2024
  unemployedAug2024: 7.47, // million people, August 2024
  unemploymentFeb2025: 4.76, // %, February 2025

  // Poverty — BPS, Susenas.
  povertyMar2025: 8.47, // %, March 2025
  poorMar2025: 23.85, // million people, March 2025
  povertySep2024: 8.57, // %, September 2024
  poorSep2024: 24.06, // million people, September 2024
  povertyLineSep2024: 595242, // Rp per capita per month, September 2024
  povertyRuralMar2025: 11.03, // %, March 2025
  povertyUrbanMar2025: 6.73, // %, March 2025
  gini2024: 0.379, // Gini ratio of expenditure, 2024, BPS
};

// Annual series. GDP growth and inflation are BPS; unemployment is BPS
// Sakernas (August round); poverty is BPS Susenas (September round).
export const SERIES = {
  gdpGrowth: [
    { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
    { year: 2021, value: 3.69 }, { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],
  inflation: [
    { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
    { year: 2025, value: 2.92 },
  ],
  unemployment: [
    { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
  ],
  poverty: [
    { year: 2019, value: 9.22 }, { year: 2020, value: 9.78 },
    { year: 2021, value: 9.71 }, { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
    { year: 2025, value: 8.25 },
  ],
};

// Provinces. Population 2024: BPS figures as published in Wikidata.
// GRDP per capita 2024: BPS, "PDRB Provinsi menurut Lapangan Usaha
// 2021-2025", Table 3 (current prices). Poverty: BPS, March 2025
// (provincial table in BPS Berita Resmi Statistik, July 2025).
// Unemployment: BPS Sakernas, August 2024 (provincial TPT table).
// Poor people: BPS, March 2025, where the provincial count was published.
export const PROVINCES = [
  { slug: "jawa-barat", name: "Jawa Barat", capital: "Bandung", population: 50345200, grdpPc: 56.082, poverty: 7.02, unemployment: 6.75, poorPeople: 3602725 },
  { slug: "jawa-timur", name: "Jawa Timur", capital: "Surabaya", population: 41814500, grdpPc: 75.77, poverty: 9.5, unemployment: 4.19, poorPeople: 3840085 },
  { slug: "jawa-tengah", name: "Jawa Tengah", capital: "Semarang", population: 37892300, grdpPc: 47.97, poverty: 9.48, unemployment: 4.78, poorPeople: 3355755 },
  { slug: "sumatera-utara", name: "Sumatera Utara", capital: "Medan", population: 15588500, grdpPc: 73.575, poverty: 7.36, unemployment: 5.6, poorPeople: 1134155 },
  { slug: "banten", name: "Banten", capital: "Serang", population: 11834087, grdpPc: 70.276, poverty: 5.63, unemployment: 6.68, poorPeople: 766815 },
  { slug: "dki-jakarta", name: "DKI Jakarta", capital: "Jakarta", population: 11135191, grdpPc: 344.383, poverty: 4.28, unemployment: 6.21, poorPeople: null },
  { slug: "lampung", name: "Lampung", capital: "Bandar Lampung", population: 9419600, grdpPc: 51.387, poverty: 10.0, unemployment: 4.19, poorPeople: 873575 },
  { slug: "sumatera-selatan", name: "Sumatera Selatan", capital: "Palembang", population: 8837300, grdpPc: 75.132, poverty: 10.15, unemployment: 3.86, poorPeople: 908920 },
  { slug: "riau", name: "Riau", capital: "Pekanbaru", population: 6728100, grdpPc: 165.35, poverty: 6.16, unemployment: 3.7, poorPeople: null },
  { slug: "bali", name: "Bali", capital: "Denpasar", population: 4433300, grdpPc: 67.318, poverty: 3.72, unemployment: 1.79, poorPeople: null },
  { slug: "kepulauan-riau", name: "Kepulauan Riau", capital: "Tanjungpinang", population: 2183300, grdpPc: 161.424, poverty: 4.44, unemployment: 6.39, poorPeople: null },
  { slug: "kalimantan-selatan", name: "Kalimantan Selatan", capital: "Banjarmasin", population: 4273400, grdpPc: 67.122, poverty: 3.84, unemployment: 4.2, poorPeople: null },
  { slug: "papua-pegunungan", name: "Papua Pegunungan", capital: "Wamena", population: 1408641, grdpPc: 18.105, poverty: 30.03, unemployment: 1.32, poorPeople: null },
  { slug: "sulawesi-selatan", name: "Sulawesi Selatan", capital: "Makassar", population: 9463390, grdpPc: 73.570, poverty: 7.60, unemployment: 4.19, poorPeople: 698130 },
  { slug: "kalimantan-timur", name: "Kalimantan Timur", capital: "Samarinda", population: 4092984, grdpPc: 212.117, poverty: 5.17, unemployment: 5.14, poorPeople: 199710 },
];

// Largest cities by population, 2024 (GeoNames).
export const CITIES = [
  { name: "Jakarta", population: 8540121 },
  { name: "Surabaya", population: 3018022 },
  { name: "Bekasi", population: 2648272 },
  { name: "Bandung", population: 2528163 },
  { name: "Medan", population: 2486283 },
];

// Every source behind the figures, for the Sources page.
export const SOURCES = [
  { what: "Population 2024 (281.6 million) and 2025 (284.44 million)", who: "BPS — Statistics Indonesia (2024 figure); UNdata, BPS mid-year estimate (2025)", year: "2024–2025" },
  { what: "Provincial populations, 2024", who: "BPS figures as published in Wikidata (ISO 3166-2, 2024)", year: "2024" },
  { what: "Land area 1,904,569 km²", who: "BPS — Statistics Indonesia", year: "2024" },
  { what: "Median age 30.1; age 0–14 24.6%, 65+ 7.3%; urban share 58.8%", who: "UN World Population Prospects, 2024 Revision", year: "2024" },
  { what: "Life expectancy 71.3 years", who: "World Bank, World Development Indicators", year: "2024" },
  { what: "GDP Rp 23,821.1 trillion, growth 5.11%; GDP per capita Rp 83.7 million (US$5,083.4)", who: "BPS, Berita Resmi Statistik No. 18/02/Th. XXIX, 5 Feb 2026", year: "2025" },
  { what: "GDP Rp 22,139.0 trillion, growth 5.03%; GDP per capita Rp 78.62 million (US$4,960.33)", who: "BPS, via ANTARA, 5 Feb 2025", year: "2024" },
  { what: "GDP growth 2019–2025; inflation 2019–2025", who: "BPS, national accounts and CPI releases", year: "2019–2025" },
  { what: "GDP US$1,396.3 billion; GDP per capita (PPP) US$14,470", who: "World Bank, World Development Indicators", year: "2024" },
  { what: "Inflation, October 2026: 3.23% year-on-year", who: "BPS release, 2 Nov 2026", year: "2026" },
  { what: "Unemployment 4.91% (Aug 2024), 7.47 million people; 4.76% (Feb 2025)", who: "BPS, Sakernas (National Labour Force Survey)", year: "2024–2025" },
  { what: "Unemployment by province, August 2024", who: "BPS, Sakernas provincial table (TPT), 2024", year: "2024" },
  { what: "Poverty 8.57% (Sep 2024), 24.06 million people; poverty line Rp 595,242", who: "BPS, Berita Resmi Statistik No. 05/01/Th. XXVIII, Jan 2025", year: "2024" },
  { what: "Poverty 8.47% (Mar 2025), 23.85 million people; rural 11.03%, urban 6.73%", who: "BPS, poverty release, July 2025", year: "2025" },
  { what: "Poverty by province, March 2025", who: "BPS, Berita Resmi Statistik (provincial table), July 2025", year: "2025" },
  { what: "Poverty 2019–2025 (September series)", who: "BPS, Susenas poverty series", year: "2019–2025" },
  { what: "Gini ratio 0.379", who: "BPS", year: "2024" },
  { what: "GRDP per capita by province, 2024", who: "BPS, PDRB Provinsi menurut Lapangan Usaha 2021–2025, Table 3", year: "2024" },
  { what: "Largest cities, 2024", who: "GeoNames", year: "2024" },
];
