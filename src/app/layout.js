import "./globals.css";

export const metadata = {
  title: "TradeSphere",
  description: "A virtual stock trading platform for practising without risk.",
  icons: { icon: "/favicon.svg" }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
