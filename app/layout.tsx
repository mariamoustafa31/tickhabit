// layout.tsx
import "./globals.css";
import { Inter } from "next/font/google";
import { AppProviders } from "./providers";
import Sidebar from "@/components/layout/Sidebar";
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "TickHabit - Dashboard",
  description:
    "Track your habits, build routines, and achieve your goals with TickHabit.",
  keywords: ["Habit Tracker", "Productivity", "Goals", "Routines"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-black`}>
        <main className="overflow-hidden  flex min-h-screen content">
          <AppProviders>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              
              <Sidebar />

              {children}
            </ThemeProvider>
          </AppProviders>
        </main>
      </body>
    </html>
  );
}
