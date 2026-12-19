import "./globals.css";
import Navbar from "@/components/Navbar";
import ProgressBar from "@/components/ProgressBar";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";

// 🔥 Step 1: ThemeProvider import kiya
import { ThemeProvider } from "@/components/ThemeProvider";
import MoreMenu from "@/components/MoreMenu";

export const metadata = {
  title: "Jisu Kumar | Open Source Contributor | Full Stack Developer",
  description:
    "Full Stack Developer, Open Source Contributor, MERN Developer, and Problem Solver.",
  keywords: [
    "Full Stack",
    "Open Source",
    "MERN",
    "React",
    "Node.js",
    "Spring Boot",
    "React Native",
  ],
  authors: [{ name: "Jisu Kumar" }],
  openGraph: {
    title:
      "Jisu Kumar | Full Stack Developer | Open Source Contributor | MERN Developer ",
    description:
      "Full Stack Developer | Open Source Contributor | MERN Developer , Open Source Contributorand Problem Solver.",
    url: "https://jisukumar.in",
    type: "website",
    images: [
      {
        url: "https://jisukumar.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jisu Kumar Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://jisukumar.in/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    // 🔥 Step 2: className="dark" hatakar suppressHydrationWarning lagaya
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* 🔥 Step 3: Sab kuch ThemeProvider me wrap kar diya */}
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <ProgressBar />
          <Navbar />
          <MouseGlow />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
        <MoreMenu />
      </body>
    </html>
  );
}
