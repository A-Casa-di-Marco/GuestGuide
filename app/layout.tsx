import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { resolveLang } from "@/lib/lang-server";
import { CIN } from "@/lib/site";
import { Logo } from "@/components/logo";
import { MarcoChat } from "@/components/marco-chat";

export const metadata: Metadata = {
  title: "A Casa di Marco · Guida per gli Ospiti",
  description: "Guida digitale per gli ospiti di A Casa di Marco, Garden Cottage Escape a Salerno.",
  manifest: "/manifest.webmanifest",
  themeColor: "#22331f",
  appleWebApp: {
    capable: true,
    title: "Casa di Marco",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/assets/logo-icon-192.png",
    shortcut: "/assets/logo-icon-192.png",
    apple: "/assets/logo-icon-192.png",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await resolveLang({});
  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <footer className="border-t border-border px-4 pb-44 pt-5 md:pb-24 text-center text-xs leading-relaxed text-muted-foreground">
            <Logo className="mx-auto mb-3 w-[150px]" />
            A Casa di Marco, Garden Cottage Escape, Salerno
            <br />
            CIN {CIN}
          </footer>
          <MarcoChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
