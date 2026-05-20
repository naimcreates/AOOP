import "./globals.css";
import "leaflet/dist/leaflet.css";

export const metadata = {
  title: "Nishwas",
  description: "Environmental Intelligence Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}