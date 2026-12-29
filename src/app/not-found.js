import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F9F7FC] to-[#FFF5F0] px-4">
      <div className="text-center">
        {/* 404 Number */}
        <div className="mb-6">
          <h1 className="text-7xl font-bold text-[#43358F] lg:text-9xl">404</h1>
          <div className="mx-auto mt-4 h-1.5 w-32 rounded-full bg-brand-orange"></div>
        </div>

        {/* Title */}
        <h2 className="mb-4 text-2xl font-semibold text-gray-900 lg:text-4xl">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mb-8 max-w-md mx-auto text-base text-gray-600 lg:text-lg">
          Sorry, the page you are looking for does not exist or has been moved. It might be unpublished or the URL might be incorrect.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#43358F] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#392b77] hover:shadow-lg"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Back to Home
          </Link>
          
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#43358F] bg-white px-6 py-3.5 text-sm font-semibold text-[#43358F] transition-all duration-300 hover:bg-[#43358F] hover:text-white"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Contact Us
          </Link>
        </div>

        {/* Additional Links */}
        <div className="mt-10 pt-8 border-t border-gray-200">
          <p className="mb-4 text-sm text-gray-500">You might be looking for:</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/about-us"
              className="text-sm text-[#43358F] hover:underline"
            >
              About Us
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/faculty"
              className="text-sm text-[#43358F] hover:underline"
            >
              Faculty
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/gallery"
              className="text-sm text-[#43358F] hover:underline"
            >
              Gallery
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/blog"
              className="text-sm text-[#43358F] hover:underline"
            >
              Blog
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/faq"
              className="text-sm text-[#43358F] hover:underline"
            >
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
