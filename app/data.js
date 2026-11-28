/* WorldStats Atlas — country data
 * Source: World Bank, World Development Indicators (WDI), via the World Bank API
 * (api.worldbank.org), retrieved 2026-11-28. Indicator codes and years:
 *   Population, total .......... SP.POP.TOTL ..... 2024
 *   GDP (current US$) .......... NY.GDP.MKTP.CD .. 2024
 *   GDP per capita (current US$) NY.GDP.PCAP.CD .. 2024
 *   Life expectancy at birth ... SP.DYN.LE00.IN .. 2023 (latest available)
 *   Surface area (sq. km) ..... AG.SRF.TOTL.K2 .. 2024
 *   GDP growth (annual %) ..... NY.GDP.MKTP.KD.ZG 2024
 *   Urban population (% total)  SP.URB.TOTL.IN.ZS 2024
 * Population trend 2015-2024 .. SP.POP.TOTL ..... 2015-2024 (millions)
 * Capitals and regions are general reference facts. Density is computed
 * in app.js as population / surface area and is not a World Bank figure.
 * Values below are copied from the API responses; GDP is rounded down to
 * whole US dollars (cents dropped), GDP per capita to whole dollars,
 * life expectancy to 1 decimal, urban share to 1 decimal, growth to 2 decimals.
 * GDP per capita is the World Bank's own published indicator value, not
 * GDP divided by the population figure above: for Russia the two differ by
 * about 1.7% (GDP/pop = $15,219 vs published $14,962), because the Bank's
 * per-capita series uses its own population vintage. Both figures are shown
 * exactly as the World Bank publishes them.
 */
const COUNTRIES = [
  { code: "IND", name: "India",          capital: "New Delhi",      region: "Asia",          pop: 1450935791, gdp: 3760813470501,  gdppc: 2592,  life: 72.0, area: 3287263, growth: 7.10,  urban: 35.4 },
  { code: "CHN", name: "China",          capital: "Beijing",        region: "Asia",          pop: 1408975000, gdp: 18729668435848, gdppc: 13293, life: 78.0, area: 9562910, growth: 4.96,  urban: 65.9 },
  { code: "USA", name: "United States",  capital: "Washington, D.C.", region: "North America", pop: 340003797, gdp: 29298013000000, gdppc: 86170, life: 78.4, area: 9831510, growth: 2.79,  urban: 80.1 },
  { code: "IDN", name: "Indonesia",      capital: "Jakarta",        region: "Asia",          pop: 283487931,  gdp: 1396301788462,  gdppc: 4925,  life: 71.1, area: 1916907, growth: 5.03,  urban: 58.8 },
  { code: "PAK", name: "Pakistan",       capital: "Islamabad",      region: "Asia",          pop: 251269164,  gdp: 371747087751,   gdppc: 1479,  life: 67.6, area: 796100,  growth: 3.08,  urban: 39.2 },
  { code: "NGA", name: "Nigeria",        capital: "Abuja",          region: "Africa",        pop: 232679478,  gdp: 252261880140,   gdppc: 1084,  life: 54.5, area: 923768,  growth: 4.07,  urban: 63.0 },
  { code: "BRA", name: "Brazil",         capital: "Brasília",       region: "South America", pop: 211998573,  gdp: 2185821610689,  gdppc: 10311, life: 75.8, area: 8510420, growth: 3.42,  urban: 87.9 },
  { code: "BGD", name: "Bangladesh",     capital: "Dhaka",          region: "Asia",          pop: 173562364,  gdp: 450119432069,   gdppc: 2593,  life: 74.7, area: 147570,  growth: 4.22,  urban: 32.7 },
  { code: "RUS", name: "Russia",         capital: "Moscow",         region: "Europe",        pop: 143669648,  gdp: 2186462268813,  gdppc: 14962, life: 73.3, area: 17125190, growth: 4.92, urban: 75.1 },
  { code: "ETH", name: "Ethiopia",       capital: "Addis Ababa",    region: "Africa",        pop: 132059767,  gdp: 149740297952,   gdppc: 1134,  life: 67.3, area: 1129819, growth: 7.61,  urban: 23.6 },
  { code: "MEX", name: "Mexico",         capital: "Mexico City",    region: "North America", pop: 130861007,  gdp: 1830489311089,  gdppc: 13988, life: 75.1, area: 1957194, growth: 1.35,  urban: 79.8 },
  { code: "JPN", name: "Japan",          capital: "Tokyo",          region: "Asia",          pop: 123975371,  gdp: 4190008188359,  gdppc: 33797, life: 84.0, area: 377975,  growth: -0.24, urban: 92.2 },
  { code: "EGY", name: "Egypt",          capital: "Cairo",          region: "Africa",        pop: 116538258,  gdp: 389059910593,   gdppc: 3338,  life: 71.6, area: 1001450, growth: 2.40,  urban: 42.8 },
  { code: "PHL", name: "Philippines",    capital: "Manila",         region: "Asia",          pop: 115843670,  gdp: 461671157905,   gdppc: 3985,  life: 69.8, area: 300000,  growth: 5.71,  urban: 55.5 },
  { code: "COD", name: "DR Congo",       capital: "Kinshasa",       region: "Africa",        pop: 109276265,  gdp: 75716176105,    gdppc: 693,   life: 61.9, area: 2345410, growth: 6.10,  urban: 44.7 },
  { code: "VNM", name: "Vietnam",        capital: "Hanoi",          region: "Asia",          pop: 100987686,  gdp: 476324572784,   gdppc: 4717,  life: 74.6, area: 331338,  growth: 7.04,  urban: 38.5 },
  { code: "IRN", name: "Iran",           capital: "Tehran",         region: "Asia",          pop: 91567738,   gdp: 475252089215,   gdppc: 5190,  life: 77.7, area: 1745150, growth: 3.66,  urban: 77.0 },
  { code: "TUR", name: "Türkiye",        capital: "Ankara",         region: "Asia",          pop: 85518661,   gdp: 1359123768774,  gdppc: 15893, life: 77.2, area: 785350,  growth: 3.33,  urban: 89.3 },
  { code: "DEU", name: "Germany",        capital: "Berlin",         region: "Europe",        pop: 83516593,   gdp: 4685592577805,  gdppc: 56104, life: 81.0, area: 357680,  growth: -0.50, urban: 82.0 },
  { code: "THA", name: "Thailand",       capital: "Bangkok",        region: "Asia",          pop: 71668011,   gdp: 529385520941,   gdppc: 7387,  life: 76.4, area: 513115,  growth: 2.95,  urban: 61.9 },
  { code: "GBR", name: "United Kingdom", capital: "London",         region: "Europe",        pop: 69281000,   gdp: 3695539513534,  gdppc: 53341, life: 81.2, area: 243610,  growth: 1.08,  urban: 83.2 },
  { code: "FRA", name: "France",         capital: "Paris",          region: "Europe",        pop: 68551653,   gdp: 3160442622465,  gdppc: 46103, life: 82.8, area: 606410,  growth: 1.19,  urban: 78.8 },
  { code: "ZAF", name: "South Africa",   capital: "Pretoria",       region: "Africa",        pop: 64007187,   gdp: 401144998374,   gdppc: 6267,  life: 66.1, area: 1219602, growth: 0.53,  urban: 63.7 },
  { code: "ITA", name: "Italy",          capital: "Rome",           region: "Europe",        pop: 58952704,   gdp: 2383435562458,  gdppc: 40430, life: 83.4, area: 302070,  growth: 0.78,  urban: 69.6 },
  { code: "KOR", name: "South Korea",    capital: "Seoul",          region: "Asia",          pop: 51751065,   gdp: 1875388209407,  gdppc: 36239, life: 83.4, area: 100460,  growth: 2.00,  urban: 81.2 },
  { code: "ESP", name: "Spain",          capital: "Madrid",         region: "Europe",        pop: 48848840,   gdp: 1725671652742,  gdppc: 35327, life: 83.9, area: 505981,  growth: 3.46,  urban: 80.3 },
  { code: "ARG", name: "Argentina",      capital: "Buenos Aires",   region: "South America", pop: 45696159,   gdp: 638365455340,   gdppc: 13970, life: 77.4, area: 2780400, growth: -1.34, urban: 92.3 },
  { code: "CAN", name: "Canada",         capital: "Ottawa",         region: "North America", pop: 41262329,   gdp: 2270076189683,  gdppc: 55016, life: 81.6, area: 15634410, growth: 2.05, urban: 82.7 },
  { code: "AUS", name: "Australia",      capital: "Canberra",       region: "Oceania",       pop: 27194286,   gdp: 1757022451653,  gdppc: 64610, life: 83.1, area: 7741220, growth: 1.37,  urban: 87.6 },
  { code: "NLD", name: "Netherlands",    capital: "Amsterdam",      region: "Europe",        pop: 17993485,   gdp: 1213936238063,  gdppc: 67465, life: 81.9, area: 41540,   growth: 1.07,  urban: 95.6 }
];

/* Population 2015-2024, millions, World Bank SP.POP.TOTL. */
const POP_TREND = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  series: [
    { code: "IND", name: "India",     values: [1328.0, 1343.9, 1359.7, 1374.7, 1389.0, 1402.6, 1414.2, 1425.4, 1438.1, 1450.9] },
    { code: "CHN", name: "China",     values: [1379.9, 1387.8, 1396.2, 1402.8, 1407.7, 1411.1, 1412.4, 1412.2, 1410.7, 1409.0] },
    { code: "USA", name: "United States", values: [321.8, 324.4, 326.6, 328.5, 330.2, 331.6, 332.1, 334.0, 336.8, 340.0] },
    { code: "IDN", name: "Indonesia", values: [261.8, 264.6, 267.3, 270.0, 272.5, 274.8, 276.8, 278.8, 281.2, 283.5] },
    { code: "NGA", name: "Nigeria",   values: [190.7, 195.4, 200.3, 204.9, 209.5, 214.0, 218.5, 223.2, 227.9, 232.7] },
    { code: "BRA", name: "Brazil",    values: [201.7, 203.2, 204.7, 206.1, 207.5, 208.7, 209.6, 210.3, 211.1, 212.0] }
  ]
};

const DATA_META = {
  source: "World Bank, World Development Indicators (WDI)",
  retrieved: "2026-11-28",
  years: { population: 2024, gdp: 2024, gdppc: 2024, life: 2023, area: 2024, growth: 2024, urban: 2024, trend: "2015–2024" },
  notes: [
    "Life expectancy is 2023 because that is the latest year the World Bank publishes for this indicator.",
    "South Africa's capital is listed as Pretoria (administrative capital; the legislature sits in Cape Town).",
    "The Netherlands' capital is Amsterdam; the seat of government is The Hague.",
    "Country name spellings follow the World Bank: Türkiye, DR Congo, Russia (Russian Federation).",
    "Density (people per sq. km) is computed from the population and area figures above."
  ]
};
