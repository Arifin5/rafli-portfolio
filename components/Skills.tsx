"use client";

import { motion } from "framer-motion";
import { Activity, Cpu, Code2, Database, Wrench, Network } from "lucide-react";

const skillGroups = [
  {
    icon: Activity,
    title: "BMS & SCADA",
    description: "Building Management and Monitoring Systems",
    skills: [
      "BMS Monitoring",
      "SCADA Operations",
      "Alarm Monitoring",
      "System Troubleshooting",
    ],
  },
  {
    icon: Cpu,
    title: "Electrical Engineering",
    description: "Electrical Infrastructure and Power Systems",
    skills: [
      "Electrical Distribution",
      "Transformer Systems",
      "Power Monitoring",
      "Electrical Troubleshooting",
    ],
  },
  {
    icon: Wrench,
    title: "Automation",
    description: "Control Systems and Engineering Solutions",
    skills: [
      "ESP32",
      "Raspberry",
      "PLC",
      "Relay & Contactor",
      "Control Panel Design",
      "Hardware Integration",
    ],
  },
  {
    icon: Code2,
    title: "Software Development",
    description: "Application and Interface Development",
    skills: ["React Native", "CSS", "HTML", "JavaScript", "PHP"],
  },
  {
    icon: Database,
    title: "Database & Backend",
    description: "Data Management and Backend Integration",
    skills: ["Supabase", "REST API", "Authentication", "Firebase", "MySQL"],
  },
  {
    icon: Network,
    title: "Tools & Technologies",
    description: "Development and Engineering Tools",
    skills: ["Git & GitHub", "VS Code", "BMS/SCADA Tools", "QElectroTech"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-500">
            Skills & Expertise
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Technical skills &
            <span className="text-blue-500"> capabilities.</span>
          </h2>

          <p className="mt-6 leading-8 text-[var(--muted)]">
            A combination of engineering knowledge, operational experience,
            automation, and software development.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 transition hover:-translate-y-1 hover:border-blue-500/50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                  <Icon size={25} />
                </div>

                <h3 className="mt-6 text-xl font-bold">{group.title}</h3>

                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs text-[var(--muted)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
