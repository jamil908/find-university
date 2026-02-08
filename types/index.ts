/**
 * TypeScript Types for University Finder
 */

export interface University {
  id: string;
  name: string;
  country: string;
  city: string;
  state?: string;
  tuitionFeeUSD: number;
  worldRanking: number;
  establishedYear: number;
  studentPopulation: number;
  acceptanceRate: number;
  internationalStudentPercentage: number;
  courses: string[];
  scholarshipAvailable: boolean;
  campusSize: number;
  employmentRate: number;
  avgGREScore?: number;
  avgIELTSScore?: number;
  imageUrl: string;
  shortDescription: string;
}

/**
 * Filter options that users can apply
 */
export interface FilterOptions {
  countries?: string[];
  cities?: string[];
  minTuition?: number;
  maxTuition?: number;
  minRanking?: number;
  maxRanking?: number;
  minEstablishedYear?: number;
  maxEstablishedYear?: number;
  courses?: string[];
  scholarshipOnly?: boolean;
  minAcceptanceRate?: number;
  maxAcceptanceRate?: number;
  minEmploymentRate?: number;
  sortBy?: SortOption;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Sort options
 */
export type SortOption = 
  | 'ranking' 
  | 'tuition' 
  | 'establishedYear' 
  | 'employmentRate' 
  | 'acceptanceRate' 
  | 'name';

/**
 * API Request/Response types
 */
export interface FilterRequest {
  filters: FilterOptions;
  page?: number;
  limit?: number;
}

export interface FilterResponse {
  data: University[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  filters: FilterOptions;
}

/**
 * Compare universities request
 */
export interface CompareRequest {
  universityIds: string[];
}

export interface CompareResponse {
  universities: University[];
}

/**
 * Search suggestion
 */
export interface SearchSuggestion {
  type: 'university' | 'country' | 'course';
  value: string;
  label: string;
}

/**
 * Filter state for frontend
 */
export interface FilterState {
  countries: string[];
  cities: string[];
  courses: string[];
  tuitionRange: [number, number];
  rankingRange: [number, number];
  establishedYearRange: [number, number];
  scholarshipOnly: boolean;
  acceptanceRateRange: [number, number];
  employmentRateRange: [number, number];
  sortBy: SortOption;
  sortOrder: 'asc' | 'desc';
}

/**
 * Pagination info
 */
export interface PaginationInfo {
  current: number;
  total: number;
  perPage: number;
  hasNext: boolean;
  hasPrev: boolean;
}
