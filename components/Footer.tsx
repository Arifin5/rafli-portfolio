"use client";

import Link from "next/link";
import { ArrowUp, Heart } from "lucide-react";
import { useEffect, useState } from "react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-[var(--border)] px-6">
      <div className="mx-auto max-w-7xl py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <Link href="#home" className="text-2xl font-bold tracking-tight">
              RAF<span className="text-blue-500">LI.</span>
            </Link>

            <p className="mt-3 text-sm text-[var(--muted)]">
              BMS Operator / Automation Engineer
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[var(--muted)] transition hover:text-blue-500"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] transition hover:border-blue-500 hover:text-blue-500"
          >
            <ArrowUp size={19} />
          </a>
        </div>

        <div className="mt-10 border-t border-[var(--border)] pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-[var(--muted)] md:flex-row">
            <p>© {currentYear ?? "2026"} Mohammad Rafli Arifin. All rights reserved.</p>

            {/* <p className="flex items-center gap-1">
              Designed & Built with
              <Heart size={13} className="fill-red-500 text-red-500" />
              using Next.js
            </p> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
