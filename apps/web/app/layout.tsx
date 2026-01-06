import type { Metadata } from "next";
import localFont from "next/font/local";
import "@repo/ui/styles.css";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import { Sidebar } from "../components/sidebar";
import { Header } from "../components/header";
import { ProjectsProvider } from "../lib/projects-store";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Project UX/UI",
  description: "Micro-frontend Monorepo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ProjectsProvider>
          <ThemeProvider
            attribute="data-theme"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="app-layout">
              <Sidebar />
              <div className="main-content">
                <Header />
                <main className="page-content">{children}</main>
              </div>
            </div>
          </ThemeProvider>
        </ProjectsProvider>
      </body>
    </html>
  );
}
