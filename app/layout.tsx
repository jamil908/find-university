import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'University Finder - Find Your Dream University',
  description: 'Advanced university search tool with intelligent filtering. Find universities by ranking, tuition, location, and more.',
  keywords: ['university', 'search', 'finder', 'education', 'study abroad'],
  viewport: 'width=device-width, initial-scale=1.0',
  robots: 'index, follow',
  openGraph: {
    title: 'University Finder - Advanced Search Tool',
    description: 'Find your perfect university with our intelligent filtering system',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        
        {/* Meta tags for SEO */}
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0ea5e9" />
      </head>
      <body>
        {/* Header Navigation */}
        <header className="sticky top-0 z-50 bg-white shadow-md">
          <nav className="container-custom py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-primary-600">🎓</h1>
                <span className="text-xl font-bold text-secondary-900">University Finder</span>
              </div>
              <div className="hidden md:flex items-center gap-6">
                <a href="/" className="text-secondary-600 hover:text-primary-600 transition-colors">
                  Home
                </a>
                <a href="#universities" className="text-secondary-600 hover:text-primary-600 transition-colors">
                  Find Universities
                </a>
              </div>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main>
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-secondary-900 text-white mt-20">
          <div className="container-custom section-spacing">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h4 className="text-white mb-4">University Finder</h4>
                <p className="text-secondary-400 text-sm">
                  Advanced search and filtering tool for finding your perfect university.
                </p>
              </div>
              <div>
                <h5 className="font-semibold text-white mb-4">Features</h5>
                <ul className="space-y-2 text-secondary-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Advanced Filtering</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">University Comparison</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Rankings & Data</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Student Reviews</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-white mb-4">Resources</h5>
                <ul className="space-y-2 text-secondary-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-white mb-4">Legal</h5>
                <ul className="space-y-2 text-secondary-400 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-secondary-700 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-secondary-400 text-sm">
                © 2026 University Finder. All rights reserved.
              </p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="text-secondary-400 hover:text-white transition-colors">Twitter</a>
                <a href="#" className="text-secondary-400 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-secondary-400 hover:text-white transition-colors">Facebook</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
