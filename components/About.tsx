"use client";

import { motion } from "framer-motion";
import { GraduationCap, BriefcaseBusiness, Code2, Zap } from "lucide-react";

const highlights = [
  {
    icon: BriefcaseBusiness,
    title: "3 Years Experience",
    description: "Data Center BMS/SCADA Operations",
  },
  {
    icon: GraduationCap,
    title: "Bachelor's Degree (S1)",
    description:
      "Electrical Engineering - Universitas Jenderal Achmad Yani (Unjani) | Apr 2026 - Present | Expected 2027",
  },
  {
    icon: GraduationCap,
    title: "Diploma (D3)",
    description: "Teknik Elektronika - Politeknik Negeri Bandung (Polban)",
  },
  {
    icon: Code2,
    title: "Software Development",
    description: "Mobile and Web Application",
  },
  {
    icon: Zap,
    title: "Automation",
    description: "Electrical Control and Monitoring",
  },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">
            About Me
          </p>

          <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Engineering knowledge meets
            <span className="text-blue-500"> technology innovation.</span>
          </h2>

          <div className="mt-10 grid gap-12 md:grid-cols-2">
            <div>
              <p className="text-lg leading-9 text-[var(--muted)]">
                I am an Electrical Engineering professional with 3 years of
                experience in Data Center operations, specializing in Building
                Management Systems (BMS), SCADA monitoring, and electrical and
                mechanical infrastructure.
              </p>

              <p className="mt-6 text-lg leading-9 text-[var(--muted)]">
                Beyond daily operations, I have a strong interest in automation
                and software development. I enjoy developing practical solutions
                that combine engineering principles with modern technology.
              </p>

              <p className="mt-6 text-lg leading-9 text-[var(--muted)]">
                My goal is to continuously improve operational efficiency,
                system reliability, and technology integration through
                engineering and innovation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:-translate-y-1 hover:border-blue-500/50"
                  >
                    <Icon size={27} className="text-blue-500" />

                    <h3 className="mt-5 font-semibold">{item.title}</h3>

                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
