"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  CalendarDays,
} from "lucide-react";

const experiences = [
  {
    type: "Professional Experience",
    title: "BMS Operator / Data Center Operations",
    company: "Data Center Operations",
    period: "3 Years Experience",
    location: "Indonesia",
    description:
      "Monitoring and operating critical data center infrastructure to maintain operational reliability, equipment performance, and facility availability.",
    responsibilities: [
      "Monitor electrical and mechanical systems through BMS and SCADA.",
      "Monitor cooling systems, power distribution, and critical alarms.",
      "Perform initial troubleshooting and coordinate incident handling.",
      "Monitor operational parameters and report abnormal conditions.",
      "Support preventive maintenance and daily operational activities.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
            Career Journey
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Experience<span className="text-blue-500">.</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-[var(--muted)]">
            My professional journey in data center operations, electrical
            systems, and building management technology.
          </p>
        </motion.div>

        <div className="relative border-l border-[var(--border)] pl-7 md:pl-10">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative pb-8"
            >
              <div className="absolute -left-[35px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-4 border-[var(--background)] bg-blue-500 md:-left-[48px]" />

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 md:p-9">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-500">
                    {experience.type}
                  </span>

                  <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
                    <CalendarDays size={16} />
                    {experience.period}
                  </div>
                </div>

                <h3 className="text-xl font-bold md:text-2xl">
                  {experience.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-5 text-sm text-[var(--muted)]">
                  <span className="flex items-center gap-2">
                    <BriefcaseBusiness size={16} />
                    {experience.company}
                  </span>

                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {experience.location}
                  </span>
                </div>

                <p className="mt-6 leading-8 text-[var(--muted)]">
                  {experience.description}
                </p>

                <div className="mt-7">
                  <h4 className="mb-4 font-semibold">Key Responsibilities</h4>

                  <ul className="space-y-3">
                    {experience.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-7 text-[var(--muted)]"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50">
            <GraduationCap className="mb-4 text-blue-500" size={28} />

            <h3 className="text-lg font-bold">Education</h3>

            <div className="mt-5 space-y-6">
              {/* S1 */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">
                    Bachelor of Electrical Engineering (S1)
                  </p>
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-500">
                    In Progress
                  </span>
                </div>

                <p className="mt-2 text-sm text-[var(--muted)]">
                  Universitas Jenderal Achmad Yani (Unjani)
                </p>

                <p className="mt-2 flex items-center gap-2 text-sm text-[var(--muted)]">
                  <CalendarDays size={15} />
                  April 2026 – Present
                </p>

                <p className="mt-1 text-sm text-blue-500">
                  Expected Graduation: 2027
                </p>
              </div>

              <div className="border-t border-[var(--border)]" />

              {/* D3 */}
              <div>
                <p className="font-semibold">
                  Diploma III – Electronics Engineering (D3)
                </p>

                <p className="mt-2 text-sm text-[var(--muted)]">
                  Politeknik Negeri Bandung (POLBAN)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
