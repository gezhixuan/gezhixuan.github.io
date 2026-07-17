import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const origin = host ? `${protocol}://${host}` : "http://localhost:3000";

  return {
    metadataBase: new URL(origin),
    title: "Zhixuan Ge — Research Assistant",
    description: "Zhixuan Ge is a Research Assistant working with Prof. Wei Qiu.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "Zhixuan Ge — Research Assistant",
      description: "Research Assistant working with Prof. Wei Qiu.",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1200, height: 630, alt: "Zhixuan Ge" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Zhixuan Ge — Research Assistant",
      description: "Research Assistant working with Prof. Wei Qiu.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
