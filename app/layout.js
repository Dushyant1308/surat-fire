import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Surat Fire Safety | Fire Safety Authority",
  description:
    "Surat Fire Safety — India's apex authority for end-to-end fire safety infrastructure. From blueprint to final implementation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
