import { Orbitron, Poppins, Montserrat_Subrayada } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AOS from "@/components/AOS/AOS";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
const MontserratSubrayadaFont = Montserrat_Subrayada({
  variable: "--font-montserrat-subrayada",
  subsets: ["latin"],
  weight: ["400", "700"],
});
export const metadata = {
  title: "Design Tingle",
  description: "Powered By Design Tingle",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${MontserratSubrayadaFont.variable} ${poppins.variable} antialiased`}
      >
        <AOS>
          <Navbar />
          {children}
          <Footer />
        </AOS>
      </body>
    </html>
  );
}
