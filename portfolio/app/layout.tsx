import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Portfolio",
  description: "Mon portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="page">
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
