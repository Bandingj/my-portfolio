import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/instrument-sans";
import "./globals.css";
import { SiteFooter } from "@/components/content";
import { Navigation } from "@/components/navigation";
import { person } from "@/lib/portfolio";
import { canIndex, metadataBase, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata(person.title, person.description, "/"),
  metadataBase,
  title: { default: `${person.name} | ${person.title}`, template: `%s | ${person.shortName}` },
  robots: { index: canIndex, follow: canIndex },
};

const themeScript = "try{const theme=localStorage.getItem('bdj-theme');if(theme==='dark'||theme==='light')document.documentElement.dataset.theme=theme}catch{}";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </body>
  </html>;
}
