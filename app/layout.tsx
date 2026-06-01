import type { Metadata } from "next";
import "./globals.css";
import ThemeProviders from "@/providers/theme-provider";
import DashboardLayout from "@/components/layout/DashboardLayout";

export const metadata: Metadata = {
  title: "Embassy CRM",
  description: "Premium CRM & Analytics Dashboard for Embassy Catering",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en">
      <body>
        <ThemeProviders>
          <DashboardLayout>{children}</DashboardLayout>
        </ThemeProviders>
      </body>
    </html>
  );
}





