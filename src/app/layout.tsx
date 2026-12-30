import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], weight: ["200", "300", "400", "500"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
    metadataBase: new URL("https://kumar3202.github.io"),
    title: "Kumara Swamy Padari",
    description: "Backend and full-stack engineer. CS master's at Northeastern.",
    icons: { icon: "/favicon-32x32.png" },
    openGraph: {
        title: "Kumara Swamy Padari",
        description: "Backend and full-stack engineer. CS master's at Northeastern.",
    },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        // next-themes writes the theme before React hydrates, which React would otherwise flag.
        <html lang="en" suppressHydrationWarning>
            <body className={`${geist.variable} ${geistMono.variable}`}>
                <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} storageKey="theme">
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
