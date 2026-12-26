import type { Metadata } from "next";
import { Anuphan } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import "./globals.css";

const anuphan = Anuphan({
  variable: "--font-anuphan",
  subsets: ["thai", "latin"],
});

export const metadata: Metadata = {
  title: {
    default: "สรุปบทเรียน AWS re/Start",
    template: "%s | สรุป AWS re/Start",
  },
  description: "สรุปบทเรียน AWS re/Start ภาษาไทย พร้อมไดอะแกรมและคำถามทบทวน",
};

// ตั้งธีมก่อนเบราว์เซอร์วาดหน้าแรก เพื่อไม่ให้หน้ากระพริบผิดสี
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${anuphan.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans leading-relaxed">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          ข้ามไปที่เนื้อหา
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
