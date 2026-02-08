# University Finder - Advanced Search Module

A modern, high-performance university search and filtering application built with Next.js 15, React 19, TypeScript, and Tailwind CSS. Part of Shabuj Global Education's initiative to improve digital student experience.

## 📋 Project Overview

**Purpose**: Provide students with an intuitive interface to discover and compare universities based on multiple criteria.

**Tech Stack**:
- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 3
- **Language**: TypeScript 5
- **Backend**: Next.js API Routes
- **Database**: In-memory (universities.ts - easily replaceable with MongoDB/PostgreSQL)

**Key Features**:
- ✅ Advanced filtering (country, city, tuition, ranking, courses, etc.)
- ✅ Server-side filtering for performance and SEO
- ✅ Real-time university comparison
- ✅ Responsive mobile-first design
- ✅ SEO optimized with schema.org markup
- ✅ High Core Web Vitals scores
- ✅ Pagination support
- ✅ Search and suggestions

## 🗂️ Project Structure

```
university-finder/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with header/footer
│   ├── globals.css              # Global styles & Tailwind setup
│   ├── page.tsx                 # Home page (hero section)
│   ├── universities/            # Universities route
│   │   └── page.tsx            # University finder main page
│   ├── api/                     # API Routes (backend)
│   │   ├── universities/
│   │   │   ├── route.ts        # GET /api/universities (filtering)
│   │   │   └── [id]/
│   │   │       └── route.ts    # GET /api/universities/[id]
│   │   ├── search/
│   │   │   └── route.ts        # GET /api/search (suggestions)
│   │   └── compare/
│   │       └── route.ts        # POST /api/compare (compare unis)
│   └── not-found.tsx           # 404 page
│
├── components/                   # React Components
│   ├── UniversityFinder.tsx     # Main finder component
│   ├── FilterPanel.tsx          # Filter controls
│   ├── UniversityCard.tsx       # Individual university card
│   ├── UniversityList.tsx       # Grid/List of universities
│   ├── Pagination.tsx           # Pagination controls
│   ├── CompareModal.tsx         # University comparison modal
│   ├── SearchBar.tsx            # Search with suggestions
│   ├── Loading.tsx              # Loading skeleton
│   └── NoResults.tsx            # Empty state
│
├── lib/                          # Utilities & Data
│   ├── universities.ts          # University database & helpers
│   ├── filters.ts               # Filter logic utilities
│   └── constants.ts             # App constants & config
│
├── types/                        # TypeScript Definitions
│   └── index.ts                # All type definitions
│
├── public/                       # Static assets
│   ├── favicon.ico
│   └── ...
│
├── styles/                       # Additional stylesheets (if needed)
│   └── ...
│
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── next.config.js              # Next.js config
├── tailwind.config.js          # Tailwind config
├── postcss.config.js           # PostCSS config
├── .eslintrc.json             # ESLint config
├── README.md                   # This file
└── .gitignore                 # Git ignore rules

```

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.17
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd university-finder
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Development server**
```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000` in your browser.

4. **Build for production**
```bash
npm run build
npm start
```

## 📊 Data Structure

### University Object
```typescript
{
  id: "uni-001",
  name: "University of Oxford",
  country: "United Kingdom",
  city: "Oxford",
  state?: "Optional state/province",
  tuitionFeeUSD: 42000,
  worldRanking: 3,
  establishedYear: 1096,
  studentPopulation: 23600,
  acceptanceRate: 3.5,
  internationalStudentPercentage: 42,
  courses: ["Law", "Engineering", "Medicine"],
  scholarshipAvailable: true,
  campusSize: 16,
  employmentRate: 98,
  avgGREScore?: 330,
  avgIELTSScore?: 7.5,
  imageUrl: "https://...",
  shortDescription: "..."
}
```

**Total Universities**: 27 real institutions across 5 regions
- 🇬🇧 UK: 10 universities
- 🇺🇸 USA: 7 universities
- 🇨🇦 Canada: 4 universities
- 🇦🇺 Australia: 4 universities
- 🇪🇺 Europe: 2 universities

## 🔍 Filtering System

### Available Filters
- **Country**: UK, USA, Canada, Australia, Switzerland, Netherlands
- **City**: Multiple cities per country
- **Tuition**: Range slider (USD)
- **World Ranking**: Range slider
- **Established Year**: Range slider
- **Courses**: Multi-select (Law, Engineering, Medicine, etc.)
- **Scholarships**: Toggle (scholarship available)
- **Acceptance Rate**: Range slider (%)
- **Employment Rate**: Range slider (%)

### Sorting Options
- By Ranking (ascending = best first)
- By Tuition (low to high / high to low)
- By Established Year (oldest / newest)
- By Employment Rate
- By Acceptance Rate
- By Name (alphabetical)

### Server-Side Filtering
All filtering happens on the server for:
- ✅ Better performance (reduced data transfer)
- ✅ Improved SEO (better server-side rendering)
- ✅ Security (input validation on backend)
- ✅ Scalability (handles large datasets)

## 📡 API Endpoints

### Get Universities (with filtering)
```
GET /api/universities?country=UK&minTuition=20000&sortBy=ranking&page=1&limit=12
```

**Query Parameters**:
- `countries`: string[] (comma-separated)
- `cities`: string[] (comma-separated)
- `minTuition`, `maxTuition`: number
- `minRanking`, `maxRanking`: number
- `courses`: string[] (comma-separated)
- `scholarshipOnly`: boolean
- `sortBy`: 'ranking' | 'tuition' | 'establishedYear' | 'name' | 'employmentRate'
- `sortOrder`: 'asc' | 'desc'
- `page`: number (default: 1)
- `limit`: number (default: 12)

**Response**:
```json
{
  "data": [...],
  "total": 150,
  "page": 1,
  "limit": 12,
  "totalPages": 13,
  "filters": {...}
}
```

### Get Single University
```
GET /api/universities/uni-001
```

### Search Suggestions
```
GET /api/search?q=oxford
```

### Compare Universities
```
POST /api/compare
{
  "universityIds": ["uni-001", "uni-002"]
}
```

## 🎨 UI Components

### UniversityFinder Component
Main component orchestrating the entire finder experience.

**Props**: None (uses API)

**State Management**:
- Filters
- Sort options
- Pagination
- Selected universities for comparison

### FilterPanel Component
Controls for all filtering options.

**Features**:
- Range sliders for numeric filters
- Multi-select dropdowns
- Toggle switches
- Reset button

### UniversityCard Component
Displays a single university in grid/list format.

**Features**:
- University image with lazy loading
- Key statistics (ranking, tuition, etc.)
- Quick action buttons (details, compare)
- Scholarship badge

### CompareModal Component
Side-by-side university comparison.

**Features**:
- Compare up to 2 universities
- Highlight differences
- Close button
- Download comparison option (bonus)

## ⚡ Performance Optimizations

### Image Optimization
- ✅ Next.js Image component with automatic optimization
- ✅ WebP format with fallback
- ✅ Lazy loading
- ✅ Responsive image sizing
- ✅ CDN delivery (Unsplash)

### Code Optimization
- ✅ Code splitting (automatic with App Router)
- ✅ Tree shaking
- ✅ Minification
- ✅ CSS optimization (Tailwind purging)
- ✅ JavaScript compression (SWC)

### Rendering Strategy
- ✅ Server-Side Rendering (SSR) for filtering results
- ✅ Client-Side Hydration for interactivity
- ✅ Incremental Static Regeneration (ISR) for university data
- ✅ Revalidation every 1 hour (configurable)

### Core Web Vitals Targets
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

## 🔐 SEO Features

### Meta Tags
- ✅ Dynamic page titles and descriptions
- ✅ Open Graph tags for social sharing
- ✅ Keywords
- ✅ Canonical URLs

### Structured Data
- ✅ Schema.org markup for universities
- ✅ Organization schema
- ✅ Course schema
- ✅ Breadcrumb schema

### Technical SEO
- ✅ XML sitemap (auto-generated)
- ✅ Robots.txt
- ✅ Mobile-first indexing
- ✅ Fast page load (Core Web Vitals)
- ✅ Clean URL structure
- ✅ Internal linking strategy

## 📱 Responsive Design

**Breakpoints**:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

**Mobile-First Approach**:
- ✅ Mobile filters collapse to modals on small screens
- ✅ Grid changes from 4 cols (desktop) to 1 col (mobile)
- ✅ Navigation responsive
- ✅ Touch-friendly buttons and targets

## 🧪 Testing & Quality

### Code Quality
- TypeScript strict mode enabled
- ESLint for code standards
- Prettier for code formatting

### Running Type Check
```bash
npm run type-check
```

### Running Linter
```bash
npm run lint
```

## 📦 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Other Platforms
- Netlify: Connect GitHub repo
- AWS Amplify: Push to Git
- Docker: Create Dockerfile

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

## 🎯 Future Enhancements

### Phase 2
- [ ] User authentication & saved universities
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Email notifications for new matches
- [ ] University reviews & ratings
- [ ] PDF export of university details
- [ ] Integration with university APIs

### Phase 3
- [ ] AI-powered recommendations
- [ ] Chatbot for student guidance
- [ ] Video tours of universities
- [ ] Live chat with counselors
- [ ] Mobile app (React Native)

## 📝 License

This project is proprietary software developed for Shabuj Global Education.

## 👥 Support & Contact

For questions or issues, contact: develop.shabuj@gmail.com

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

**Last Updated**: February 2026
**Version**: 1.0.0
