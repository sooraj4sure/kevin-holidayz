import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";
import TripPlannerBot from "../components/TripPlannerBot";

export const metadata = {
  title: "Kevin Holidayz Tours & Travels — Kerala Tour Packages | Kizhakkambalam",
  description:
    "Kevin Holidayz Tours & Travels, Kizhakkambalam, Kerala — Kerala holiday packages, houseboat stays in Alleppey, Munnar hill trips, taxi services and group tours. Plan your trip or enquire on WhatsApp.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Fraunces (elegant serif headings) + Manrope (clean sans body) —
            plain <link> tags, no next/font/google. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper font-body text-bodytext antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* WhatsApp bottom-right, trip planner bot bottom-left — never
            colliding. */}
        <WhatsAppFloat />
        <TripPlannerBot />
      </body>
    </html>
  );
}
