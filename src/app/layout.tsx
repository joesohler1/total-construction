import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Total Construction - Residential Specialists",
  description: "Expert residential construction and home renovation services. Custom homes, kitchen remodels, additions, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetBrainsMono.variable} font-sans antialiased bg-black text-white`}
      >
        <nav className="bg-gradient-to-r from-gray-900 to-black p-4 shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            <a href="/" className="text-2xl font-black tracking-wider bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent hover:from-white hover:to-gray-300 transition-all duration-300">
              TOTAL CONSTRUCTION
            </a>
            <div className="flex space-x-8">
              <a href="/" className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded">
                HOME
              </a>
              <a
                href="/services"
                className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded"
              >
                SERVICES
              </a>
              <a
                href="/portfolio"
                className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded"
              >
                PORTFOLIO
              </a>
              <a
                href="/contact"
                className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded"
              >
                CONTACT
              </a>
              <a
                href="/status"
                className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded"
              >
                PROJECT STATUS
              </a>
            </div>
          </div>
        </nav>
        {children}
        <footer className="bg-gradient-to-r from-gray-900 to-black p-8 border-t border-gray-800">
          <div className="container mx-auto">
            {/* Main Footer Content */}
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
              {/* Logo */}
              <div className="text-center lg:text-left">
                <a href="/" className="text-3xl font-black tracking-wider bg-gradient-to-r from-gray-400 to-white bg-clip-text text-transparent hover:from-white hover:to-gray-300 transition-all duration-300">
                  TOTAL CONSTRUCTION
                </a>
                <p className="text-gray-400 font-medium mt-2">Residential Construction Specialists</p>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-wrap justify-center gap-6">
                <a href="/" className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded">
                  HOME
                </a>
                <a
                  href="/services"
                  className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded"
                >
                  SERVICES
                </a>
                <a
                  href="/portfolio"
                  className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded"
                >
                  PORTFOLIO
                </a>
                <a
                  href="/contact"
                  className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded"
                >
                  CONTACT
                </a>
                <a
                  href="/status"
                  className="text-gray-300 hover:text-white px-3 py-2 font-bold tracking-wide transition-colors duration-200 hover:bg-gray-800 rounded"
                >
                  PROJECT STATUS
                </a>
              </div>
            </div>

            {/* Contact Info & Copyright */}
            <div className="mt-8 pt-6 border-t border-gray-800">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z"/>
                    </svg>
                    <span className="text-gray-400 font-medium">(208) 254-1435</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                    </svg>
                    <span className="text-gray-400 font-medium">office@totalconstructionidaho.com</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22S19,14.25 19,9A7,7 0 0,0 12,2Z"/>
                    </svg>
                    <span className="text-gray-400 font-medium">Malad City, Idaho</span>
                  </div>
                </div>
                <p className="text-gray-500 text-sm font-medium">
                  © 2025 Total Construction. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
