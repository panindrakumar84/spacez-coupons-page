import type { Metadata } from "next";
import { Lexend_Deca, Playfair_Display } from "next/font/google";
import "./globals.css";

const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lexend",
  display: "swap", // Add this for better loading
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-serif",
  display: "swap", // Add this
});

export const metadata: Metadata = {
  title: "Spacez - Offers & Coupons",
  description: "Get exclusive offers and coupons",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lexendDeca.variable} ${playfairDisplay.variable}`}
    >
      <body className={`${lexendDeca.variable} ${playfairDisplay.variable}`}>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
              }
              window.scrollTo(0, 0);
            `,
          }}
        />
      </body>
    </html>
  );
}
