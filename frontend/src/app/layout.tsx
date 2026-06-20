
import "./globals.css";


export const metadata = {
    title: "Real Estate Platform",
    description: "Buy, Sell, and Discover properties easily",
    keywords: ["real estate", "property", "rent", "buy house"],
    openGraph: {
      title: "Real Estate Platform",
      description: "Find your dream property",
      type: "website",
      url: "http://localhost:3000",
    },
  };
  
  export default function RootLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <html lang="en">
        <body>{children}</body>
      </html>
    );
  }