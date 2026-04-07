import "./globals.css";

export const metadata = {
  title: "Apple Vision Pro",
  description: "Spatial computing, reimagined. A new era of immersive computing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
