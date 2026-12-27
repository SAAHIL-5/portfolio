import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
export const metadata: Metadata = {
  title: "Sahil Kumar — Full-Stack Developer",
  description:
    "Full-stack developer at TCS in Noida, India. Explore Team Task Manager, CraftIQ and Konnect, browse source code and download my resume.",
  icons: { icon: "/mark.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
