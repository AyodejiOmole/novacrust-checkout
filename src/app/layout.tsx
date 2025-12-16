import type { Metadata } from "next";
// import { Outfit } from "next/font/google";

import "./globals.css";

// const outfit = Outfit({
//   subsets: ["latin"],
// });

// ${outfit.className} 

export const metadata: Metadata = {
  title: "Novacrust - Checkout",
  description: "Checkout Widget for the Novacrust Web App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}