import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VPN Block Bypass Router — Auto-switching VPN for Restricted Regions",
  description: "Hardware and software that automatically switches VPN protocols when government blocks are detected. Stay connected anywhere."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6358561b-8929-499f-8696-037e2d07c9d7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
