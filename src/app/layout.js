import "./globals.css"; // <-- THIS IS CRUCIAL
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "EPLQ Web App",
  description: "Efficient Privacy-Preserving Location-Based Query",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-white min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  );
}
