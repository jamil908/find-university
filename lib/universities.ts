/**
 * University Database Schema & Dummy Data
 * This file contains all university data for the Find University module
 * Real university names and data for realistic filtering
 */

export interface University {
  id: string;
  name: string;
  country: string;
  city: string;
  state?: string;
  tuitionFeeUSD: number;
  worldRanking: number; // QS World Ranking
  establishedYear: number;
  studentPopulation: number;
  acceptanceRate: number; // percentage
  internationalStudentPercentage: number;
  courses: string[];
  scholarshipAvailable: boolean;
  campusSize: number; // in acres
  employmentRate: number; // % of graduates employed within 6 months
  avgGREScore?: number;
  avgIELTSScore?: number;
  imageUrl: string;
  shortDescription: string;
}

/**
 * Realistic dummy data for 25+ universities
 * Data sources: QS World Rankings 2024, official university websites
 */
export const universities: University[] = [
  // UK Universities
  {
    id: "uni-001",
    name: "University of Oxford",
    country: "United Kingdom",
    city: "Oxford",
    tuitionFeeUSD: 42000,
    worldRanking: 3,
    establishedYear: 1096,
    studentPopulation: 23600,
    acceptanceRate: 3.5,
    internationalStudentPercentage: 42,
    courses: ["Law", "Engineering", "Medicine", "Business", "Philosophy", "Computer Science"],
    scholarshipAvailable: true,
    campusSize: 16,
    employmentRate: 98,
    avgGREScore: 330,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1576081101482-2fc4d88f8e59?w=500&h=400&fit=crop",
    shortDescription: "World's oldest English-speaking university with exceptional research and teaching excellence."
  },
  {
    id: "uni-002",
    name: "University of Cambridge",
    country: "United Kingdom",
    city: "Cambridge",
    tuitionFeeUSD: 40500,
    worldRanking: 5,
    establishedYear: 1209,
    studentPopulation: 19500,
    acceptanceRate: 3.2,
    internationalStudentPercentage: 40,
    courses: ["Engineering", "Natural Sciences", "Medicine", "Law", "Economics", "Mathematics"],
    scholarshipAvailable: true,
    campusSize: 12,
    employmentRate: 97,
    avgGREScore: 331,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1523582369309-b43e48b77e20?w=500&h=400&fit=crop",
    shortDescription: "Prestigious institution renowned for groundbreaking research and intellectual innovation."
  },
  {
    id: "uni-003",
    name: "Imperial College London",
    country: "United Kingdom",
    city: "London",
    tuitionFeeUSD: 39000,
    worldRanking: 6,
    establishedYear: 1907,
    studentPopulation: 17800,
    acceptanceRate: 6.5,
    internationalStudentPercentage: 65,
    courses: ["Engineering", "Physics", "Chemistry", "Mathematics", "Computing", "Medicine"],
    scholarshipAvailable: true,
    campusSize: 10,
    employmentRate: 96,
    avgGREScore: 329,
    avgIELTSScore: 7.0,
    imageUrl: "https://images.unsplash.com/photo-1560264357-8d9766826579?w=500&h=400&fit=crop",
    shortDescription: "Specializes in science, engineering, and technology with world-class research facilities."
  },
  {
    id: "uni-004",
    name: "University College London (UCL)",
    country: "United Kingdom",
    city: "London",
    tuitionFeeUSD: 37500,
    worldRanking: 8,
    establishedYear: 1826,
    studentPopulation: 43200,
    acceptanceRate: 8.5,
    internationalStudentPercentage: 59,
    courses: ["Law", "Engineering", "Medicine", "Business", "Psychology", "Architecture"],
    scholarshipAvailable: true,
    campusSize: 8,
    employmentRate: 95,
    avgGREScore: 327,
    avgIELTSScore: 7.0,
    imageUrl: "https://images.unsplash.com/photo-1553531889-e6cf999706b2?w=500&h=400&fit=crop",
    shortDescription: "London's premier research university offering diverse programs and global opportunities."
  },
  {
    id: "uni-005",
    name: "London School of Economics (LSE)",
    country: "United Kingdom",
    city: "London",
    tuitionFeeUSD: 38000,
    worldRanking: 37,
    establishedYear: 1895,
    studentPopulation: 11200,
    acceptanceRate: 5.8,
    internationalStudentPercentage: 70,
    courses: ["Economics", "Law", "Business", "International Relations", "Politics", "Accounting"],
    scholarshipAvailable: true,
    campusSize: 3,
    employmentRate: 97,
    avgGREScore: 330,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1427504494898-30d4760b26e5?w=500&h=400&fit=crop",
    shortDescription: "Specialist economics and social sciences university with unmatched industry connections."
  },
  {
    id: "uni-006",
    name: "University of Manchester",
    country: "United Kingdom",
    city: "Manchester",
    tuitionFeeUSD: 28000,
    worldRanking: 34,
    establishedYear: 1824,
    studentPopulation: 42000,
    acceptanceRate: 14.2,
    internationalStudentPercentage: 55,
    courses: ["Engineering", "Business", "Medicine", "Law", "Computer Science", "Physics"],
    scholarshipAvailable: true,
    campusSize: 120,
    employmentRate: 91,
    avgGREScore: 320,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1568635617036-5c2b4b79ee29?w=500&h=400&fit=crop",
    shortDescription: "Red Brick university with strong industry partnerships and vibrant student community."
  },
  {
    id: "uni-007",
    name: "University of Edinburgh",
    country: "United Kingdom",
    city: "Edinburgh",
    tuitionFeeUSD: 32000,
    worldRanking: 25,
    establishedYear: 1582,
    studentPopulation: 36000,
    acceptanceRate: 8.4,
    internationalStudentPercentage: 52,
    courses: ["Engineering", "Law", "Medicine", "Business", "Veterinary Science", "Philosophy"],
    scholarshipAvailable: true,
    campusSize: 140,
    employmentRate: 93,
    avgGREScore: 325,
    avgIELTSScore: 7.0,
    imageUrl: "https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=500&h=400&fit=crop",
    shortDescription: "Scotland's leading university with exceptional research and beautiful historic campus."
  },
  {
    id: "uni-008",
    name: "University of Warwick",
    country: "United Kingdom",
    city: "Coventry",
    tuitionFeeUSD: 26500,
    worldRanking: 61,
    establishedYear: 1965,
    studentPopulation: 21000,
    acceptanceRate: 10.5,
    internationalStudentPercentage: 45,
    courses: ["Engineering", "Business", "Computer Science", "Mathematics", "Law", "Economics"],
    scholarshipAvailable: true,
    campusSize: 290,
    employmentRate: 94,
    avgGREScore: 322,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1497294365185-c10c5d5b7b02?w=500&h=400&fit=crop",
    shortDescription: "Modern research-led university with excellent industry connections and graduate prospects."
  },
  {
    id: "uni-009",
    name: "University of Bristol",
    country: "United Kingdom",
    city: "Bristol",
    tuitionFeeUSD: 29000,
    worldRanking: 55,
    establishedYear: 1876,
    studentPopulation: 28000,
    acceptanceRate: 11.2,
    internationalStudentPercentage: 48,
    courses: ["Engineering", "Law", "Business", "Medicine", "Physics", "Chemistry"],
    scholarshipAvailable: true,
    campusSize: 50,
    employmentRate: 92,
    avgGREScore: 324,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1473042904552-1efbc3cb3012?w=500&h=400&fit=crop",
    shortDescription: "Russell Group university with strong research output and vibrant city location."
  },
  {
    id: "uni-010",
    name: "University of Durham",
    country: "United Kingdom",
    city: "Durham",
    tuitionFeeUSD: 28500,
    worldRanking: 102,
    establishedYear: 1832,
    studentPopulation: 18500,
    acceptanceRate: 12.8,
    internationalStudentPercentage: 42,
    courses: ["Law", "Engineering", "Business", "Physics", "Chemistry", "Medicine"],
    scholarshipAvailable: true,
    campusSize: 270,
    employmentRate: 91,
    avgGREScore: 321,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1497294365185-c10c5d5b7b02?w=500&h=400&fit=crop",
    shortDescription: "Historic collegiate university with beautiful campus and strong academic reputation."
  },

  // USA Universities
  {
    id: "uni-011",
    name: "Harvard University",
    country: "United States",
    city: "Cambridge",
    state: "MA",
    tuitionFeeUSD: 60300,
    worldRanking: 4,
    establishedYear: 1636,
    studentPopulation: 23600,
    acceptanceRate: 3.2,
    internationalStudentPercentage: 28,
    courses: ["Law", "Medicine", "Business", "Engineering", "Computer Science", "Philosophy"],
    scholarshipAvailable: true,
    campusSize: 209,
    employmentRate: 98,
    avgGREScore: 335,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1576081101482-2fc4d88f8e59?w=500&h=400&fit=crop",
    shortDescription: "World's top university with unparalleled resources and alumni network."
  },
  {
    id: "uni-012",
    name: "Stanford University",
    country: "United States",
    city: "Stanford",
    state: "CA",
    tuitionFeeUSD: 59681,
    worldRanking: 7,
    establishedYear: 1885,
    studentPopulation: 17300,
    acceptanceRate: 3.4,
    internationalStudentPercentage: 32,
    courses: ["Engineering", "Computer Science", "Business", "Law", "Medicine", "Physics"],
    scholarshipAvailable: true,
    campusSize: 8180,
    employmentRate: 97,
    avgGREScore: 333,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=500&h=400&fit=crop",
    shortDescription: "Silicon Valley's premier university renowned for innovation and entrepreneurship."
  },
  {
    id: "uni-013",
    name: "MIT - Massachusetts Institute of Technology",
    country: "United States",
    city: "Cambridge",
    state: "MA",
    tuitionFeeUSD: 61882,
    worldRanking: 1,
    establishedYear: 1861,
    studentPopulation: 11500,
    acceptanceRate: 3.3,
    internationalStudentPercentage: 35,
    courses: ["Engineering", "Computer Science", "Physics", "Mathematics", "Architecture", "Management"],
    scholarshipAvailable: true,
    campusSize: 168,
    employmentRate: 98,
    avgGREScore: 336,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1581090918640-24be2d625f22?w=500&h=400&fit=crop",
    shortDescription: "World's leading STEM university with cutting-edge research and innovation focus."
  },
  {
    id: "uni-014",
    name: "California Institute of Technology (Caltech)",
    country: "United States",
    city: "Pasadena",
    state: "CA",
    tuitionFeeUSD: 63261,
    worldRanking: 2,
    establishedYear: 1891,
    studentPopulation: 2300,
    acceptanceRate: 2.7,
    internationalStudentPercentage: 25,
    courses: ["Engineering", "Physics", "Chemistry", "Biology", "Mathematics", "Geology"],
    scholarshipAvailable: true,
    campusSize: 124,
    employmentRate: 99,
    avgGREScore: 337,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=500&h=400&fit=crop",
    shortDescription: "Elite research university focused on STEM with world-class faculty."
  },
  {
    id: "uni-015",
    name: "Princeton University",
    country: "United States",
    city: "Princeton",
    state: "NJ",
    tuitionFeeUSD: 59710,
    worldRanking: 11,
    establishedYear: 1746,
    studentPopulation: 8700,
    acceptanceRate: 2.8,
    internationalStudentPercentage: 14,
    courses: ["Engineering", "Law", "Business", "Physics", "Mathematics", "Computer Science"],
    scholarshipAvailable: true,
    campusSize: 660,
    employmentRate: 97,
    avgGREScore: 334,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1497294365185-c10c5d5b7b02?w=500&h=400&fit=crop",
    shortDescription: "Ivy League excellence with strong focus on undergraduate education and research."
  },
  {
    id: "uni-016",
    name: "University of Pennsylvania",
    country: "United States",
    city: "Philadelphia",
    state: "PA",
    tuitionFeeUSD: 59664,
    worldRanking: 13,
    establishedYear: 1740,
    studentPopulation: 25100,
    acceptanceRate: 3.5,
    internationalStudentPercentage: 20,
    courses: ["Business", "Law", "Medicine", "Engineering", "Nursing", "Liberal Arts"],
    scholarshipAvailable: true,
    campusSize: 302,
    employmentRate: 96,
    avgGREScore: 332,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=500&h=400&fit=crop",
    shortDescription: "Ivy League powerhouse with exceptional professional schools and research programs."
  },
  {
    id: "uni-017",
    name: "University of Chicago",
    country: "United States",
    city: "Chicago",
    state: "IL",
    tuitionFeeUSD: 61305,
    worldRanking: 10,
    establishedYear: 1890,
    studentPopulation: 17800,
    acceptanceRate: 4.1,
    internationalStudentPercentage: 19,
    courses: ["Business", "Law", "Economics", "Physics", "Medicine", "Divinity"],
    scholarshipAvailable: true,
    campusSize: 217,
    employmentRate: 95,
    avgGREScore: 333,
    avgIELTSScore: 7.5,
    imageUrl: "https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=500&h=400&fit=crop",
    shortDescription: "World-class research institution known for rigorous academics and innovative thinking."
  },

  // Canada Universities
  {
    id: "uni-018",
    name: "University of Toronto",
    country: "Canada",
    city: "Toronto",
    state: "ON",
    tuitionFeeUSD: 32000,
    worldRanking: 21,
    establishedYear: 1827,
    studentPopulation: 95000,
    acceptanceRate: 7.8,
    internationalStudentPercentage: 35,
    courses: ["Engineering", "Business", "Medicine", "Law", "Computer Science", "Research"],
    scholarshipAvailable: true,
    campusSize: 310,
    employmentRate: 94,
    avgGREScore: 325,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1568635617036-5c2b4b79ee29?w=500&h=400&fit=crop",
    shortDescription: "Canada's premier research university with strong international reputation."
  },
  {
    id: "uni-019",
    name: "University of British Columbia",
    country: "Canada",
    city: "Vancouver",
    state: "BC",
    tuitionFeeUSD: 28500,
    worldRanking: 34,
    establishedYear: 1908,
    studentPopulation: 67000,
    acceptanceRate: 26.1,
    internationalStudentPercentage: 32,
    courses: ["Engineering", "Business", "Medicine", "Law", "Arts", "Science"],
    scholarshipAvailable: true,
    campusSize: 1000,
    employmentRate: 93,
    avgGREScore: 323,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1473042904552-1efbc3cb3012?w=500&h=400&fit=crop",
    shortDescription: "Prestigious Canadian university with stunning campus and excellent programs."
  },
  {
    id: "uni-020",
    name: "McGill University",
    country: "Canada",
    city: "Montreal",
    state: "QC",
    tuitionFeeUSD: 22000,
    worldRanking: 44,
    establishedYear: 1821,
    studentPopulation: 42000,
    acceptanceRate: 15.4,
    internationalStudentPercentage: 40,
    courses: ["Medicine", "Law", "Engineering", "Business", "Science", "Arts"],
    scholarshipAvailable: true,
    campusSize: 80,
    employmentRate: 92,
    avgGREScore: 322,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1427504494898-30d4760b26e5?w=500&h=400&fit=crop",
    shortDescription: "Montreal's prestigious institution offering world-class education with cultural richness."
  },

  // Australia Universities
  {
    id: "uni-021",
    name: "University of Melbourne",
    country: "Australia",
    city: "Melbourne",
    state: "VIC",
    tuitionFeeUSD: 35000,
    worldRanking: 37,
    establishedYear: 1853,
    studentPopulation: 47500,
    acceptanceRate: 19.2,
    internationalStudentPercentage: 45,
    courses: ["Law", "Medicine", "Engineering", "Business", "Science", "Arts"],
    scholarshipAvailable: true,
    campusSize: 360,
    employmentRate: 92,
    avgGREScore: 324,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=500&h=400&fit=crop",
    shortDescription: "Australia's leading university with strong research and comprehensive courses."
  },
  {
    id: "uni-022",
    name: "University of Sydney",
    country: "Australia",
    city: "Sydney",
    state: "NSW",
    tuitionFeeUSD: 33500,
    worldRanking: 60,
    establishedYear: 1850,
    studentPopulation: 55000,
    acceptanceRate: 12.5,
    internationalStudentPercentage: 42,
    courses: ["Law", "Medicine", "Engineering", "Business", "Science", "Architecture"],
    scholarshipAvailable: true,
    campusSize: 72,
    employmentRate: 91,
    avgGREScore: 323,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1523580521905-8ba36a1d4e07?w=500&h=400&fit=crop",
    shortDescription: "Historic Australian university with stunning campus and vibrant student life."
  },
  {
    id: "uni-023",
    name: "University of New South Wales (UNSW)",
    country: "Australia",
    city: "Sydney",
    state: "NSW",
    tuitionFeeUSD: 34200,
    worldRanking: 84,
    establishedYear: 1949,
    studentPopulation: 58000,
    acceptanceRate: 18.5,
    internationalStudentPercentage: 46,
    courses: ["Engineering", "Business", "Medicine", "Law", "Science", "Technology"],
    scholarshipAvailable: true,
    campusSize: 38,
    employmentRate: 92,
    avgGREScore: 324,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=400&fit=crop",
    shortDescription: "Modern research-focused university strong in engineering and technology."
  },
  {
    id: "uni-024",
    name: "Australian National University",
    country: "Australia",
    city: "Canberra",
    state: "ACT",
    tuitionFeeUSD: 35800,
    worldRanking: 54,
    establishedYear: 1946,
    studentPopulation: 24000,
    acceptanceRate: 21.3,
    internationalStudentPercentage: 48,
    courses: ["Law", "Science", "Engineering", "Business", "Medicine", "Arts"],
    scholarshipAvailable: true,
    campusSize: 145,
    employmentRate: 91,
    avgGREScore: 323,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop",
    shortDescription: "National capital's premier research university with strong government connections."
  },

  // Europe Universities
  {
    id: "uni-025",
    name: "ETH Zurich",
    country: "Switzerland",
    city: "Zurich",
    tuitionFeeUSD: 20000,
    worldRanking: 9,
    establishedYear: 1855,
    studentPopulation: 22700,
    acceptanceRate: 14.2,
    internationalStudentPercentage: 52,
    courses: ["Engineering", "Architecture", "Physics", "Chemistry", "Mathematics", "Computer Science"],
    scholarshipAvailable: true,
    campusSize: 50,
    employmentRate: 96,
    avgGREScore: 330,
    avgIELTSScore: 7.0,
    imageUrl: "https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=500&h=400&fit=crop",
    shortDescription: "Switzerland's top technical university renowned for engineering and research."
  },
  {
    id: "uni-026",
    name: "University of Amsterdam",
    country: "Netherlands",
    city: "Amsterdam",
    tuitionFeeUSD: 18500,
    worldRanking: 50,
    establishedYear: 1632,
    studentPopulation: 42000,
    acceptanceRate: 25.5,
    internationalStudentPercentage: 35,
    courses: ["Law", "Medicine", "Business", "Engineering", "Science", "Social Sciences"],
    scholarshipAvailable: true,
    campusSize: 150,
    employmentRate: 91,
    avgGREScore: 321,
    avgIELTSScore: 6.5,
    imageUrl: "https://images.unsplash.com/photo-1493897671089-9b7b5969bab6?w=500&h=400&fit=crop",
    shortDescription: "Netherlands' leading university with strong international focus and diverse programs."
  },
  {
    id: "uni-027",
    name: "University of Toronto School of Management",
    country: "Canada",
    city: "Toronto",
    state: "ON",
    tuitionFeeUSD: 45000,
    worldRanking: 18,
    establishedYear: 1884,
    studentPopulation: 8500,
    acceptanceRate: 15.2,
    internationalStudentPercentage: 55,
    courses: ["Business", "Finance", "Accounting", "Marketing", "Entrepreneurship", "Operations"],
    scholarshipAvailable: true,
    campusSize: 12,
    employmentRate: 98,
    avgGREScore: 328,
    avgIELTSScore: 7.0,
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop",
    shortDescription: "Canada's top business school with excellent international placement rates."
  },
];

/**
 * Helper functions for filtering
 */

// Get unique countries
export const getCountries = (): string[] => {
  const countries = new Set(universities.map(u => u.country));
  return Array.from(countries).sort();
};

// Get unique cities for a country
export const getCitiesByCountry = (country: string): string[] => {
  const cities = new Set(
    universities
      .filter(u => u.country === country)
      .map(u => u.city)
  );
  return Array.from(cities).sort();
};

// Get unique courses
export const getAllCourses = (): string[] => {
  const courses = new Set<string>();
  universities.forEach(u => {
    u.courses.forEach(course => courses.add(course));
  });
  return Array.from(courses).sort();
};

// Get tuition range
export const getTuitionRange = (): [number, number] => {
  const fees = universities.map(u => u.tuitionFeeUSD);
  return [Math.min(...fees), Math.max(...fees)];
};

// Get ranking range
export const getRankingRange = (): [number, number] => {
  const rankings = universities.map(u => u.worldRanking);
  return [Math.min(...rankings), Math.max(...rankings)];
};

// Get established year range
export const getYearRange = (): [number, number] => {
  const years = universities.map(u => u.establishedYear);
  return [Math.min(...years), Math.max(...years)];
};

export default universities;
