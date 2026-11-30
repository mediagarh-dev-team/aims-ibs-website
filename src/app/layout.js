import localFont from "next/font/local";
import "./globals.css";
import { headers } from "next/headers";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { buildOrganisationJsonLd } from "@/_helper/seo";

const ibmPlexSans = localFont({
  src: "./fonts/IBM Plex Sans.woff2",
  variable: "--font-ibm-plex-sans",
  display: "swap",
  weight: "100 700",
});

const generalSans = localFont({
  src: [
    { path: "./fonts/GeneralSans-Regular.woff2", weight: "400" },
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600" },
    { path: "./fonts/GeneralSans-Bold.woff2", weight: "700" },
  ],
  variable: "--font-general-sans-loaded",
  display: "swap",
});

export const metadata = {
  title: {
    default: "AIMS IBS Business School Bangalore",
    template: "%s | AIMS IBS",
  },
  description: "AIMS IBS is a top-ranked business school in Bangalore offering MBA, PGDM and executive management programs.",
};

export default async function RootLayout({ children }) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || headersList.get("x-invoke-path") || "";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${generalSans.variable}`}>
      <body suppressHydrationWarning className={isAdmin ? "bg-[#F4F6FB] font-sans antialiased" : ""}>
        {/* Organisation JSON-LD — injected once for all public pages */}
        {!isAdmin && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(buildOrganisationJsonLd()) }}
          />
        )}
        {isAdmin ? (
          children
        ) : (
          <>
            <Header />
            <main className="min-h-[calc(100vh-8rem)]">{children}</main>
            <Footer />
          </>
        )}
      </body>
    </html>
  );
}
