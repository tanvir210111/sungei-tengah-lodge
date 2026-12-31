import "./globals.css";

export const metadata = {
  title: "Sungei Tengah Lodge (ST Lodge) | Singapore Foreign Worker Dormitory & Leasing Directory",
  description:
    "Official-style leasing portal and Singapore foreign worker dormitory directory featuring Sungei Tengah Lodge (500 Old Choa Chu Kang Road) and 40+ MOM-compliant worker accommodations across West, North, East & Central Singapore.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
