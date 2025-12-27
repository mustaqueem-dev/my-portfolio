import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google"; // Import Orbitron for headers
import "./globals.css"; // <--- Ye line honi chahiye!
const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const orbitron = Orbitron({ subsets: ["latin"], variable: '--font-orbitron' });

export const metadata: Metadata = {
  title: "Md Mustaqueem | Full Stack Developer",
  description: "Immersive 3D Portfolio of a MERN Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark"> 
      <body className={`${inter.variable} ${orbitron.variable} bg-black text-white overflow-x-hidden selection:bg-cyan-500 selection:text-black`}>
        {children}
      </body>
    </html>
  );
}