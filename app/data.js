// Indonesia in Numbers — data
// Every figure below was checked against an official publication before it
// was written here. Each series names its source and the year it covers;
// figures from different publishers are never mixed inside one series.
// Sources: BPS-Statistics Indonesia (Badan Pusat Statistik), World Bank
// World Development Indicators, United Nations World Population Prospects
// 2024, CIA World Factbook, IZA World of Labour (BPS SAKERNAS data).

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const LATEST_YEAR = 2024;

// Annual national series, 2015-2024. Values are indexed by year.
export const SERIES = {
  population: {
    label: "Population",
    unit: "million people",
    shortUnit: "m",
    source: "BPS-Statistics Indonesia, mid-year population",
    note: "Mid-year estimate of all residents, 2020 Population Census base.",
    values: { 2015: 255.2, 2016: 258.5, 2017: 261.4, 2018: 264.2, 2019: 266.9, 2020: 270.2, 2021: 272.7, 2022: 275.7, 2023: 278.7, 2024: 281.6 },
  },
  gdpNominal: {
    label: "GDP, nominal",
    unit: "trillion rupiah",
    shortUnit: "Rp tn",
    source: "BPS-Statistics Indonesia, national accounts (current prices)",
    note: "Gross domestic product at current market prices.",
    values: { 2015: 11526, 2016: 12402, 2017: 13590, 2018: 14839, 2019: 15833, 2020: 15443, 2021: 16977, 2022: 19588, 2023: 20892, 2024: 22139 },
  },
  gdpPerCapitaRp: {
    label: "GDP per capita",
    unit: "thousand rupiah",
    shortUnit: "Rp k",
    source: "BPS-Statistics Indonesia, national accounts",
    note: "Nominal GDP divided by mid-year population. 2024 is also US$4,960.",
    values: { 2015: 45120, 2016: 47957, 2017: 51891, 2018: 55992, 2019: 59060, 2020: 56953, 2021: 62258, 2022: 71030, 2023: 74965, 2024: 78620 },
  },
  growth: {
    label: "Real GDP growth",
    unit: "percent per year",
    shortUnit: "%",
    source: "BPS-Statistics Indonesia, national accounts (2010 constant prices)",
    note: "Year-on-year change in GDP at constant 2010 prices.",
    values: { 2015: 4.88, 2016: 5.03, 2017: 5.07, 2018: 5.17, 2019: 5.02, 2020: -2.07, 2021: 3.69, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  },
  inflation: {
    label: "Inflation (CPI)",
    unit: "percent, December year-on-year",
    shortUnit: "%",
    source: "BPS-Statistics Indonesia, Consumer Price Index",
    note: "December year-on-year change in the consumer price index. The 2024 annual average was 2.3%.",
    values: { 2015: 3.35, 2016: 3.02, 2017: 3.61, 2018: 3.13, 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  },
  unemployment: {
    label: "Unemployment rate",
    unit: "percent of labour force",
    shortUnit: "%",
    source: "BPS-Statistics Indonesia, National Labour Force Survey (SAKERNAS), August",
    note: "Open unemployment rate (TPT), measured each August.",
    values: { 2015: 6.18, 2016: 5.61, 2017: 5.50, 2018: 5.34, 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
  },
  poverty: {
    label: "Poverty rate",
    unit: "percent of population",
    shortUnit: "%",
    source: "BPS-Statistics Indonesia, National Socio-Economic Survey (SUSENAS), September",
    note: "Share of people below the national poverty line (cost of basic needs). September 2024: 24.06 million people; poverty line Rp595,242 per capita per month.",
    values: { 2015: 11.13, 2016: 10.70, 2017: 10.12, 2018: 9.66, 2019: 9.22, 2020: 10.19, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57 },
  },
};

// The six headline cards on the overview, in display order, plus two
// static cards (trade and life expectancy) so the overview shows eight.
export const HEADLINE_CARDS = [
  { key: "population", format: "millions1dp", trend: "up" },
  { key: "gdpNominal", format: "rupiahTn", trend: "up" },
  { key: "gdpPerCapitaRp", format: "rupiahK", trend: "up" },
  { key: "growth", format: "percent2dp", trend: "neutral" },
  { key: "unemployment", format: "percent2dp", trend: "downGood" },
  { key: "poverty", format: "percent2dp", trend: "downGood" },
  { key: "tradeSurplus", format: "static" },
  { key: "lifeExpectancy", format: "static" },
];

// Static headline cards: single-year figures with no annual series.
export const STATIC_CARDS = {
  tradeSurplus: {
    label: "Goods trade surplus",
    big: "+$31.0bn",
    unit: "goods exports minus imports · 2024",
    delta: "+$31.0bn surplus",
    deltaTone: "good",
    source: "World Bank, World Development Indicators, 2024",
  },
  lifeExpectancy: {
    label: "Life expectancy at birth",
    big: "71.3 years",
    unit: "women 73.4 · men 69.2 · 2024",
    delta: "Rising slowly over the decade",
    deltaTone: "good",
    source: "World Bank, World Development Indicators, 2024",
  },
};

// Latest official releases after the 2015-2024 annual series: the newest
// figures BPS has published, each with its release date. Kept apart from
// the annual series so years and survey rounds are never mixed.
export const LATEST_RELEASES = [
  { label: "GDP growth, Q3 2026", value: "5.47%", detail: "Year-on-year; Q1 2026 5.61%, Q2 2026 5.29%", source: "BPS, released 5 Nov 2026" },
  { label: "Poverty rate, Mar 2026", value: "8.07%", detail: "22.93 million people — lowest on record", source: "BPS, released 5 Aug 2026" },
  { label: "Unemployment, Aug 2026", value: "4.75%", detail: "7.38 million unemployed of 155.37 million in the labour force", source: "BPS, released 5 Nov 2026" },
  { label: "Human Development Index, 2026", value: "76.59", detail: "Up from 75.90 in 2025 and 75.02 in 2024", source: "BPS, released Nov 2026" },
  { label: "Gini ratio, Sep 2025", value: "0.363", detail: "Down from 0.375 in March 2025", source: "BPS, released Nov 2025" },
  { label: "Population, mid-2025", value: "284.4m", detail: "Mid-year projection; 38 provinces below", source: "BPS, Statistical Yearbook 2025" },
];

// Share of nominal GDP by industry, 2024 (BPS national accounts).
export const SECTOR_SHARES_2024 = [
  { sector: "Manufacturing", share: 19.0 },
  { sector: "Wholesale and retail trade", share: 13.1 },
  { sector: "Agriculture, forestry and fishing", share: 12.6 },
  { sector: "Construction", share: 10.1 },
  { sector: "Mining and quarrying", share: 9.2 },
  { sector: "Transport and storage", share: 6.1 },
  { sector: "All other sectors", share: 29.9 },
];

// Employment by broad sector, 2024 (CIA World Factbook estimates).
export const EMPLOYMENT_BROAD_2024 = [
  { sector: "Services", share: 50.2 },
  { sector: "Agriculture", share: 27.3 },
  { sector: "Industry", share: 22.5 },
];

// Detailed employment shares, August 2025 (BPS SAKERNAS release).
// Shown separately from the 2024 broad split so years are never mixed.
export const EMPLOYMENT_DETAIL_2025 = [
  { sector: "Agriculture, forestry and fishing", share: 28.2 },
  { sector: "Wholesale and retail trade", share: 18.7 },
  { sector: "Manufacturing", share: 13.9 },
];

// Labour facts, 2024.
export const LABOUR_FACTS_2024 = [
  { label: "People employed", value: "145 million", source: "BPS SAKERNAS, via IZA World of Labour, 2024" },
  { label: "Informal workers", value: "58% of workers", source: "BPS, status-based measure, 2024" },
  { label: "Youth unemployment (ages 15-24)", value: "13.1%", source: "ILO modelled estimate via CIA World Factbook, 2024" },
  { label: "Female labour-force participation", value: "56.4%", source: "BPS SAKERNAS, via IZA World of Labour, 2024" },
];

// People facts, 2024 unless a year is given.
export const PEOPLE_FACTS = [
  { label: "Life expectancy at birth", value: "71.3 years", detail: "Women 73.4, men 69.2", source: "World Bank, World Development Indicators, 2024" },
  { label: "Fertility rate", value: "2.11 births per woman", detail: "Down from 2.35 in 2015", source: "UN World Population Prospects 2024" },
  { label: "Median age", value: "30.1 years", detail: "Up from 27.9 in 2015", source: "UN World Population Prospects 2024" },
  { label: "Urban population", value: "58.8%", detail: "166.6 million people live in towns and cities", source: "UN World Population Prospects 2024" },
  { label: "Adult literacy", value: "96%", detail: "Latest published value, 2020", source: "World Bank, World Development Indicators, 2020" },
  { label: "People using the internet", value: "72.8%", detail: "Share of the population", source: "World Bank, World Development Indicators, 2024" },
  { label: "Human Development Index", value: "0.728", detail: "Rank 113 of 193 countries", source: "UNDP Human Development Report, 2023" },
];

// Merchandise trade, 2024 (World Bank, World Development Indicators).
export const TRADE_2024 = {
  exports: 264.7,
  imports: 233.7,
  balance: 31.0,
  exportsGoodsServices: 311.5,
  exportsShareGdp: 22.3,
  topProducts: [
    { product: "Mineral fuels and oils", share: 20.8 },
    { product: "Animal and vegetable fats and oils", share: 11.7 },
    { product: "Iron and steel", share: 8.6 },
  ],
};

// All 38 provinces, mid-2025 population (BPS-Statistics Indonesia,
// Indonesia Population Projection 2020-2050 from the 2020 Population
// Census, mid-year/June 2025). Population is in people; share is the
// province's share of the 2025 national mid-year population (284.4
// million); density is people per square kilometre of land; growth is
// the average annual growth rate 2020-2025. The figures are rounded to
// the nearest hundred people, so they sum to 284,438,600 against the
// published national total of 284,438,800; shares sum to exactly 100.0.
// col/row place each province on the tile map, arranged roughly by
// geography: west to east, north to south. Capitals are the provincial
// capitals as listed by BPS.
export const PROVINCES_ALL_2025 = [
  { name: "Aceh", code: "AC", island: "Sumatra", capital: "Banda Aceh", population: 5626000, share: 1.98, density: 99, growth: 1.37, col: 1, row: 1 },
  { name: "North Sumatra", code: "SU", island: "Sumatra", capital: "Medan", population: 15785800, share: 5.55, density: 218, growth: 1.37, col: 2, row: 1 },
  { name: "West Sumatra", code: "SB", island: "Sumatra", capital: "Padang", population: 5914300, share: 2.08, density: 140, growth: 1.41, col: 1, row: 2 },
  { name: "Riau", code: "RI", island: "Sumatra", capital: "Pekanbaru", population: 6811200, share: 2.39, density: 76, growth: 1.34, col: 2, row: 2 },
  { name: "Jambi", code: "JM", island: "Sumatra", capital: "Jambi", population: 3768500, share: 1.32, density: 77, growth: 1.28, col: 2, row: 3 },
  { name: "South Sumatra", code: "SS", island: "Sumatra", capital: "Palembang", population: 8928500, share: 3.14, density: 103, growth: 1.12, col: 2, row: 4 },
  { name: "Bengkulu", code: "BE", island: "Sumatra", capital: "Bengkulu", population: 2138000, share: 0.75, density: 106, growth: 1.30, col: 1, row: 3 },
  { name: "Lampung", code: "LA", island: "Sumatra", capital: "Bandar Lampung", population: 9522900, share: 3.35, density: 284, growth: 1.18, col: 1, row: 4 },
  { name: "Bangka Belitung Islands", code: "BB", island: "Sumatra", capital: "Pangkal Pinang", population: 1550800, share: 0.55, density: 93, growth: 1.34, col: 3, row: 2 },
  { name: "Riau Islands", code: "KR", island: "Sumatra", capital: "Tanjung Pinang", population: 2213500, share: 0.78, density: 268, growth: 1.48, col: 3, row: 1 },
  { name: "Jakarta", code: "JK", island: "Java", capital: "Jakarta", population: 10678000, share: 3.75, density: 16155, growth: 0.23, col: 4, row: 5 },
  { name: "West Java", code: "JB", island: "Java", capital: "Bandung", population: 50759000, share: 17.85, density: 1370, growth: 1.06, col: 5, row: 5 },
  { name: "Central Java", code: "JT", island: "Java", capital: "Semarang", population: 38233900, share: 13.44, density: 1113, growth: 0.97, col: 6, row: 5 },
  { name: "Yogyakarta", code: "YO", island: "Java", capital: "Yogyakarta", population: 3781500, share: 1.33, density: 1193, growth: 0.64, col: 6, row: 6 },
  { name: "East Java", code: "JI", island: "Java", capital: "Surabaya", population: 42089300, share: 14.80, density: 876, growth: 0.73, col: 7, row: 5 },
  { name: "Banten", code: "BT", island: "Java", capital: "Serang", population: 12537400, share: 4.41, density: 1341, growth: 1.10, col: 3, row: 5 },
  { name: "Bali", code: "BA", island: "Bali and Nusa Tenggara", capital: "Denpasar", population: 4461300, share: 1.57, density: 798, growth: 0.69, col: 8, row: 5 },
  { name: "West Nusa Tenggara", code: "NB", island: "Bali and Nusa Tenggara", capital: "Mataram", population: 5731100, share: 2.01, density: 291, growth: 1.58, col: 9, row: 5 },
  { name: "East Nusa Tenggara", code: "NT", island: "Bali and Nusa Tenggara", capital: "Kupang", population: 5742600, share: 2.02, density: 124, growth: 1.60, col: 10, row: 5 },
  { name: "West Kalimantan", code: "KB", island: "Kalimantan", capital: "Pontianak", population: 5766000, share: 2.03, density: 39, growth: 1.33, col: 4, row: 3 },
  { name: "Central Kalimantan", code: "KT", island: "Kalimantan", capital: "Palangka Raya", population: 2845000, share: 1.00, density: 19, growth: 1.35, col: 5, row: 3 },
  { name: "South Kalimantan", code: "KS", island: "Kalimantan", capital: "Banjarmasin", population: 4323300, share: 1.52, density: 116, growth: 1.26, col: 6, row: 3 },
  { name: "East Kalimantan", code: "KI", island: "Kalimantan", capital: "Samarinda", population: 4267600, share: 1.50, density: 34, growth: 2.67, col: 6, row: 2 },
  { name: "North Kalimantan", code: "KU", island: "Kalimantan", capital: "Tanjung Selor", population: 749400, share: 0.26, density: 11, growth: 1.39, col: 7, row: 2 },
  { name: "North Sulawesi", code: "SA", island: "Sulawesi", capital: "Manado", population: 2721400, share: 0.96, density: 188, growth: 0.79, col: 9, row: 2 },
  { name: "Central Sulawesi", code: "ST", island: "Sulawesi", capital: "Palu", population: 3156100, share: 1.11, density: 51, growth: 1.18, col: 8, row: 3 },
  { name: "South Sulawesi", code: "SG", island: "Sulawesi", capital: "Makassar", population: 9563100, share: 3.36, density: 211, growth: 1.11, col: 8, row: 4 },
  { name: "Southeast Sulawesi", code: "SR", island: "Sulawesi", capital: "Kendari", population: 2836700, share: 1.00, density: 78, growth: 1.65, col: 9, row: 4 },
  { name: "Gorontalo", code: "GO", island: "Sulawesi", capital: "Gorontalo", population: 1242200, share: 0.44, density: 103, growth: 1.24, col: 8, row: 2 },
  { name: "West Sulawesi", code: "SL", island: "Sulawesi", capital: "Mamuju", population: 1525300, share: 0.54, density: 92, growth: 1.53, col: 7, row: 4 },
  { name: "Maluku", code: "ML", island: "Maluku", capital: "Ambon", population: 1970600, share: 0.69, density: 43, growth: 1.35, col: 10, row: 3 },
  { name: "North Maluku", code: "MU", island: "Maluku", capital: "Sofifi", population: 1373800, share: 0.48, density: 42, growth: 1.45, col: 10, row: 2 },
  { name: "West Papua", code: "PB", island: "Papua", capital: "Manokwari", population: 587600, share: 0.21, density: 10, growth: 1.68, col: 11, row: 1 },
  { name: "Southwest Papua", code: "PD", island: "Papua", capital: "Sorong", population: 636400, share: 0.22, density: 16, growth: 1.57, col: 11, row: 2 },
  { name: "Papua", code: "PA", island: "Papua", capital: "Jayapura", population: 1073600, share: 0.38, density: 13, growth: 1.34, col: 12, row: 1 },
  { name: "Central Papua", code: "PT", island: "Papua", capital: "Nabire", population: 1492300, share: 0.52, density: 24, growth: 1.49, col: 12, row: 2 },
  { name: "Highland Papua", code: "PP", island: "Papua", capital: "Wamena", population: 1484900, share: 0.52, density: 29, growth: 1.39, col: 12, row: 3 },
  { name: "South Papua", code: "PS", island: "Papua", capital: "Merauke", population: 549700, share: 0.19, density: 5, growth: 1.44, col: 12, row: 4 },
];

// The ten largest provinces, for the bar chart in the Regions section.
export const PROVINCES_2025 = [...PROVINCES_ALL_2025]
  .sort((a, b) => b.population - a.population)
  .slice(0, 10);

// GRDP per capita, 2024, current prices (BPS, Gross Regional Domestic
// Product of Provinces in Indonesia by Industry 2021-2025). 2024 is
// preliminary in the BPS release.
export const GRDP_PER_CAPITA_2024 = [
  { province: "Jakarta", value: 344.4 },
  { province: "East Kalimantan", value: 212.1 },
  { province: "North Kalimantan", value: 198.7 },
  { province: "Riau", value: 165.4 },
  { province: "Riau Islands", value: 161.4 },
  { province: "East Java", value: 75.8 },
  { province: "West Java", value: 56.1 },
  { province: "Central Java", value: 48.0 },
];

// Island totals, mid-2025 (BPS). The three islands below hold about 85%
// of the population; the rest live on Kalimantan, Bali and Nusa Tenggara,
// Maluku and Papua.
export const ISLAND_TOTALS_2025 = [
  { island: "Java", population: 158079100, share: 55.6 },
  { island: "Sumatra", population: 62259500, share: 21.9 },
  { island: "Sulawesi", population: 21044800, share: 7.4 },
];

// Country facts that frame the site.
export const COUNTRY_FACTS = {
  fullName: "Republic of Indonesia",
  capital: "Jakarta",
  provinces: 38,
  islands: "17,508",
  landAreaKm2: "1,890,180",
  language: "Bahasa Indonesia",
  currency: "Indonesian rupiah (IDR)",
  independence: "17 August 1945",
};

// Every dataset on the site, for the Data & sources section.
export const DATASETS = [
  { dataset: "Population, mid-year", coverage: "2015-2024", source: "BPS-Statistics Indonesia", detail: "Mid-year estimate of all residents, 2020 Population Census base. 2025 mid-year: 284.4 million." },
  { dataset: "GDP, nominal and real growth", coverage: "2015-2024", source: "BPS-Statistics Indonesia, national accounts", detail: "Current prices for nominal GDP; 2010 constant prices for growth." },
  { dataset: "GDP per capita", coverage: "2015-2024", source: "BPS-Statistics Indonesia, national accounts", detail: "Nominal GDP divided by mid-year population. 2024: Rp78.62 million, about US$4,960." },
  { dataset: "Inflation (CPI)", coverage: "2015-2024", source: "BPS-Statistics Indonesia", detail: "December year-on-year change in the consumer price index. The 2024 annual average was 2.3%." },
  { dataset: "Unemployment rate (TPT)", coverage: "2015-2024", source: "BPS-Statistics Indonesia, SAKERNAS", detail: "Open unemployment rate, measured each August, as a share of the labour force." },
  { dataset: "Poverty rate", coverage: "2015-2024", source: "BPS-Statistics Indonesia, SUSENAS", detail: "Share below the national poverty line (cost of basic needs), measured each September. September 2024: 8.57%, 24.06 million people." },
  { dataset: "GDP by industry", coverage: "2024", source: "BPS-Statistics Indonesia, national accounts", detail: "Each industry's share of nominal GDP at current prices." },
  { dataset: "Employment by sector", coverage: "2024", source: "CIA World Factbook; BPS SAKERNAS via IZA World of Labour", detail: "Broad split is a 2024 estimate; detailed shares come from the national labour force survey." },
  { dataset: "Life expectancy, fertility, urban share", coverage: "2024", source: "World Bank WDI; UN World Population Prospects 2024", detail: "Life expectancy is a World Bank indicator; fertility, median age and urban share are UN estimates." },
  { dataset: "Literacy and internet use", coverage: "2020 / 2024", source: "World Bank, World Development Indicators", detail: "Adult literacy is the latest published value (2020); internet use is 2024." },
  { dataset: "Merchandise trade", coverage: "2024", source: "World Bank, World Development Indicators", detail: "Exports and imports of goods in current US dollars; product shares from CEPII BACI reconciled customs data." },
  { dataset: "Provincial population", coverage: "Mid-2025", source: "BPS-Statistics Indonesia", detail: "Mid-year provincial estimates from the 2020-2050 population projection; all 38 provinces are listed. Java holds 55.6% of the population." },
  { dataset: "Latest releases (poverty, jobs, growth, HDI, inequality)", coverage: "2025-2026", source: "BPS-Statistics Indonesia", detail: "Poverty March 2026 8.07%; unemployment August 2026 4.75%; GDP growth Q3 2026 5.47% year-on-year; HDI 2026 76.59; Gini ratio September 2025 0.363." },
  { dataset: "GRDP per capita by province", coverage: "2024", source: "BPS-Statistics Indonesia", detail: "Current prices; 2024 is preliminary in the BPS release." },
];
// ---------------------------------------------------------------------------
// Catatan dokumentasi v2 — Indonesia in Numbers
// ---------------------------------------------------------------------------
// File ini menyimpan dan menyusun seluruh data yang dipakai entri v2.
// Ia adalah sumber angka untuk peta tile 38 provinsi, tabel, grafik,
// komparator, dan kalkulator, sehingga konsistensi angka terjaga.
// Data penduduk tiap provinsi mengacu pada angka BPS pertengahan 2025,
// dengan total nasional sekitar 284,4 juta jiwa.
// Strip rilis terbaru mengambil angka dari kumpulan ini: PDB kuartal
// III 2026 tumbuh 5,47 persen year-on-year, kemiskinan Maret 2026
// sebesar 8,07 persen, pengangguran Agustus 2026 sebesar 4,75 persen,
// IPM 2026 sebesar 76,59, dan Gini September 2025 sebesar 0,363.
// Delapan kartu headline menampilkan indikator pilihan yang datanya
// dirangkum dari struktur yang didefinisikan di sini.
// Pencarian global mengandalkan daftar nama dan label yang tersimpan
// di sini, sehingga hasil pencarian selalu selaras dengan data.
// Tabel 38 provinsi beserta kolom pertumbuhannya dibaca dari susunan
// ini, termasuk urutan provinsi dan nilai tiap kolomnya.
// Komparator head-to-head antar provinsi mengambil dua entri dari
// kumpulan yang sama, sehingga perbandingan memakai basis yang identik.
// Kalkulator daya beli rupiah memakai deret penyesuai nilai uang yang
// disimpan di sini, dengan patokan Rp 100.000 tahun 2015 setara dengan
// Rp 128.793 tahun 2024.
// Penataan data dibuat eksplisit dan mudah ditelusuri, agar angka yang
// tampil di satu bagian tidak berbeda dengan angka di bagian lain.
// Perubahan angka di masa depan cukup dilakukan pada kumpulan ini,
// tanpa harus menyentuh logika tampilan di file lain.
// Seluruh isi file ini bersifat lokal dan statis, sesuai sifat situs
// yang tidak mengambil data dari jaringan saat berjalan.
