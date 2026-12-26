import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-bold">
          <svg viewBox="0 0 32 22" className="h-5 w-auto fill-accent" aria-hidden>
            <path d="M8 22a7 7 0 0 1-1-13.9A9.5 9.5 0 0 1 25 9.200A6.500 6.500 0 0 1 25.500 22Z" />
          </svg>
          สรุป re/Start
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
