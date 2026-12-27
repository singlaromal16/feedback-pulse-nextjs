
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://your-domain.vercel.app"
  ),

  title: {
    default: "FeedbackPulse | AI Customer Feedback Analytics",
    template: "%s | FeedbackPulse",
  },

  description:
    "Analyze customer feedback using AI-powered sentiment analysis and actionable business insights.",

  openGraph: {
    title: "FeedbackPulse | AI Customer Feedback Analytics",
    description:
      "Understand your customers with AI-powered feedback analytics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

