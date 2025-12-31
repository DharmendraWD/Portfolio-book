import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const myFont = localFont({
  src: "../../src/font/SatoshiRegular.otf",
  variable: "--font-myfont",
});


export const metadata = {
  title: "Dharmendra",
  description: "Dharmendra Thakur a web developer who is passionate about creating immersive web experiences with modern technologies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={myFont.variable}>
      <body
        className={`${myFont.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
