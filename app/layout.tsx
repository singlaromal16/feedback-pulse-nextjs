
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FeedbackPulse | AI Customer Feedback Analytics",
  description:
    "Understand customer feedback with AI-powered sentiment analysis, analytics and actionable insights.",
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
