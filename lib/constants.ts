/**
 * Application Constants and Configuration
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  TIMEOUT: 10000,
  RETRIES: 3,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 100,
  LIMITS: [12, 24, 48],
};

// Filter Defaults
export const FILTER_DEFAULTS = {
  SORT_BY: 'ranking' as const,
  SORT_ORDER: 'asc' as const,
  MIN_TUITION: 0,
  MAX_TUITION: 100000,
  MIN_RANKING: 1,
  MAX_RANKING: 1000,
  MIN_YEAR: 1100,
  MAX_YEAR: 2024,
  MIN_ACCEPTANCE: 0,
  MAX_ACCEPTANCE: 100,
  MIN_EMPLOYMENT: 0,
  MAX_EMPLOYMENT: 100,
};

// Sorting Options
export const SORT_OPTIONS = [
  { value: 'ranking', label: 'Best Ranking', order: 'asc' as const },
  { value: 'tuition', label: 'Lowest Tuition', order: 'asc' as const },
  { value: 'tuition_desc', label: 'Highest Tuition', order: 'desc' as const },
  { value: 'establishedYear', label: 'Most Historic', order: 'desc' as const },
  { value: 'employmentRate', label: 'Highest Employment', order: 'desc' as const },
  { value: 'acceptanceRate', label: 'Easiest to Get In', order: 'asc' as const },
  { value: 'name', label: 'Name (A-Z)', order: 'asc' as const },
] as const;

// Common Courses
export const COURSES = [
  'Law',
  'Engineering',
  'Medicine',
  'Business',
  'Computer Science',
  'Physics',
  'Chemistry',
  'Mathematics',
  'Economics',
  'Psychology',
  'Architecture',
  'Nursing',
  'Finance',
  'Marketing',
  'Accounting',
  'Philosophy',
  'Liberal Arts',
  'Natural Sciences',
  'International Relations',
  'Art & Design',
];

// Countries with Flags
export const COUNTRIES = [
  { name: 'United Kingdom', code: 'UK', flag: '🇬🇧' },
  { name: 'United States', code: 'US', flag: '🇺🇸' },
  { name: 'Canada', code: 'CA', flag: '🇨🇦' },
  { name: 'Australia', code: 'AU', flag: '🇦🇺' },
  { name: 'Switzerland', code: 'CH', flag: '🇨🇭' },
  { name: 'Netherlands', code: 'NL', flag: '🇳🇱' },
];

// Currency Formatting
export const CURRENCY_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

// Number Formatting
export const NUMBER_FORMATTER = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

// Percentage Formatting
export const PERCENTAGE_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

// UI Constants
export const UI = {
  DEBOUNCE_DELAY: 300,
  ANIMATION_DURATION: 300,
  MODAL_Z_INDEX: 50,
  HEADER_Z_INDEX: 40,
  TRANSITION: 'all 0.2s ease-in-out',
};

// Breakpoints (Tailwind)
export const BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

// Cache Configuration
export const CACHE_CONFIG = {
  UNIVERSITIES_CACHE_TIME: 3600, // 1 hour in seconds
  SEARCH_CACHE_TIME: 300, // 5 minutes
  FILTER_OPTIONS_CACHE_TIME: 3600, // 1 hour
};

// Meta Tags
export const META_TAGS = {
  SITE_NAME: 'University Finder',
  SITE_DESCRIPTION: 'Advanced university search and comparison tool. Find your dream university with intelligent filtering.',
  BRAND_COLOR: '#0ea5e9',
  TWITTER_HANDLE: '@shabujglobal',
};

// Messages
export const MESSAGES = {
  LOADING: 'Loading universities...',
  ERROR: 'Something went wrong. Please try again.',
  NO_RESULTS: 'No universities found matching your criteria.',
  SELECT_TWO: 'Please select 2 universities to compare.',
  COMPARE_SUCCESS: 'Universities comparison loaded.',
  FILTER_RESET: 'All filters have been reset.',
};

// Validation
export const VALIDATION = {
  MIN_SEARCH_LENGTH: 2,
  MAX_SEARCH_LENGTH: 100,
  MAX_COMPARE_UNIVERSITIES: 2,
  MAX_FILTER_SELECTIONS: 10,
};

// Feature Flags
export const FEATURES = {
  ENABLE_COMPARE: true,
  ENABLE_SEARCH: true,
  ENABLE_SUGGESTIONS: true,
  ENABLE_FILTERS: true,
  ENABLE_SORTING: true,
  ENABLE_PAGINATION: true,
  ENABLE_REVIEWS: false, // Coming soon
  ENABLE_CHAT: false, // Coming soon
};

export default {
  API_CONFIG,
  PAGINATION,
  FILTER_DEFAULTS,
  SORT_OPTIONS,
  COURSES,
  COUNTRIES,
  CURRENCY_FORMATTER,
  NUMBER_FORMATTER,
  PERCENTAGE_FORMATTER,
  UI,
  BREAKPOINTS,
  CACHE_CONFIG,
  META_TAGS,
  MESSAGES,
  VALIDATION,
  FEATURES,
};
