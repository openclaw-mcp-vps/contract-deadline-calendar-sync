import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Deadline Calendar Sync",
  description: "Sync contract deadlines to team calendars automatically with AI-powered date extraction."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4b3ecab9-d1af-42d1-bb6a-74ceaaeefdc6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
