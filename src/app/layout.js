import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TelegramTracker from '../components/TelegramTracker';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://i.worklifeallght.com/"),
  verification: {
  google: "ZVxknKzLE0r7XA1U3HmYjlZo4cjUsczwF69VKbQNBUo",
},

  title: "upmc Alight Worklife: Benefits, 401(k) & Pay Login",
  description: "upmc Alight Worklife sign in — manage upmc Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",

  icons: {
    icon: "/workkk.svg",
    shortcut: "/workkk.svg",
    apple: "/workkk.svg",
  },

  keywords: [
    "upmc",
    "upmc center",
    "benefits portal",
    "employee portal",
  
    "digital alight",
  ],

  authors: [{ name: "Alight Worklife" }],
  creator: "Alight Worklife",
  publisher: "Alight Worklife",
  applicationName: "Alight Worklife",
  category: "business",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
   title: "upmc Alight Worklife: Benefits, 401(k) & Pay Login",
  description: "upmc Alight Worklife sign in — manage upmc Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",

    url: "https://i.worklifeallght.com/",
    siteName: "Alight Worklife",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/workkk.svg",
        width: 1200,
        height: 630,
        alt: "Alight Worklife",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "upmc Alight Worklife: Benefits, 401(k) & Pay Login",
  description: "upmc Alight Worklife sign in — manage upmc Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",

    images: ["/workkk.svg"],
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TelegramTracker/>
        {children}</body>
    </html>
  );
}
