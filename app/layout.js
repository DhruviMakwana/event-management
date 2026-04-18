import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

// Component CSS imports guaranteed to be included in the bundle
import "../components/Navbar.css";
import "../components/Hero.css";
import "../components/EventList.css";
import "../components/EventCard.css";
import "../components/HowItWorks.css";
import "../components/Partners.css";
import "../components/JoinCTA.css";
import "../components/Footer.css";
import "../components/BookingModal.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Eventique | Premium Event Booking",
  description: "Discover and book exclusive events with ease.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
