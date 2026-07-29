import "./globals.css";

export const metadata = {
  title: "NovaHealth — Your Health, Reimagined",
  description: "AI-powered medical review, doctor appointments, and health community.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
