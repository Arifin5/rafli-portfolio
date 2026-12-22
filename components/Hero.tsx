"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28"
    >
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 py-20 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            BMS Operator & Automation Engineer
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Hello, I'm
            <br />
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Mohammad Rafli Arifin.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-[var(--muted)] md:text-lg">
            Electrical Engineering professional with 3 years of experience in
            Data Center BMS/SCADA operations, automation systems, and software
            development. Passionate about transforming engineering ideas into
            practical technology solutions.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Projects
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="/cv/cv-mohammad-rafli-arifin.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Download CV
              <Download size={18} />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/rafli-arifin-525827280"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[var(--muted)] transition hover:text-blue-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zM8 19H5V8h3v11zM6.5 6.732a1.752 1.752 0 1 1 0-3.504 1.752 1.752 0 0 1 0 3.504zM20 19h-3v-5.604c0-3.368-4-3.113-4 0V19h-3V8h3v1.765c1.396-2.586 7-2.777 7 2.476V19z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Arifin5"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[var(--muted)] transition hover:text-blue-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.35.78 1.03.78 2.08v3.09c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute inset-0 scale-105 rounded-[40px] bg-gradient-to-br from-blue-500/30 to-cyan-400/10 blur-2xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] border border-[var(--border)] bg-[var(--surface)]">
            <Image
              src="/images/profile.jpeg"
              alt="Mohammad Rafli Arifin"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-6 -left-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl">
            <p className="text-3xl font-bold text-blue-500">03+</p>
            <p className="text-xs text-[var(--muted)]">Years Experience</p>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
        <ArrowDown className="animate-bounce text-[var(--muted)]" />
      </div>
    </section>
  );
}
