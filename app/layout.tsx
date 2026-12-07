import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ishpreet Kaur — Customer Experience & Business Analytics",
  description: "Professional portfolio of Ishpreet Kaur: customer experience, premium travel operations and business analytics.",
  keywords: ["Ishpreet Kaur", "Customer Experience", "Business Analytics", "Travel Operations"],
  openGraph: {
    title: "Ishpreet Kaur — Experience Meets Intelligence",
    description: "An experienced customer experience professional building an analytical future.",
    type: "website",
    images: [{ url: "/ishpreet-profile-2026.jpg", width: 199, height: 256, alt: "Ishpreet Kaur professional portrait" }]
  },
  twitter: { card: "summary", images: ["/ishpreet-profile-2026.jpg"] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
