"use client";

import { motion } from "framer-motion";
import {
  Bot,
  ClipboardList,
  Code2,
  Network,
  SearchX,
  Workflow,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const phases = [
  {
    icon: ClipboardList,
    phase: "Test Scenarios",
    activity: "AI-generated scenarios",
    description:
      "Use ChatGPT and Claude to generate test scenarios and test cases from e-commerce user stories — covering business-critical paths and edge cases.",
  },
  {
    icon: Code2,
    phase: "Script Generation",
    activity: "Copilot authoring",
    description:
      "Use GitHub Copilot to accelerate Playwright and Selenium automation script development — reviewed and refined before merging to the main branch.",
  },
  {
    icon: Network,
    phase: "Playwright MCP",
    activity: "Model Context Protocol",
    description:
      "Implemented Playwright MCP to improve test maintainability, browser interaction, and automation execution efficiency on the CashStar e-commerce platform.",
  },
  {
    icon: SearchX,
    phase: "Debugging",
    activity: "Faster triage",
    description:
      "Use AI tools to analyze stack traces, failure patterns, and logs — speeding up root-cause identification for flaky and legitimate failures.",
  },
  {
    icon: Zap,
    phase: "Productivity",
    activity: "QA speedup",
    description:
      "Combined ChatGPT, Claude, and GitHub Copilot for test case generation, automation script development, test scenario analysis, and debugging — improving QA productivity.",
  },
  {
    icon: Bot,
    phase: "Outcome",
    activity: "Shorter QA loops",
    description:
      "AI-assisted authoring and triage shorten the sprint QA loop — enabling faster feedback, higher coverage, and more time for exploratory and risk-focused testing.",
  },
];

export function AIQASection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="ai-qa" className="section-padding" aria-label="AI-Assisted QA">
      <div className="container-wide">
        <SectionHeading
          eyebrow="AI & QA"
          title="AI-Assisted Quality Engineering"
          description="How I use ChatGPT, Claude, GitHub Copilot, and Playwright MCP across the QA lifecycle."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, i) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.phase}
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={reduced ? undefined : { y: -3 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md hover:border-primary/30"
              >
                <span
                  aria-hidden
                  className="absolute right-3 top-1 select-none text-7xl font-black leading-none text-foreground/[0.04]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  aria-hidden
                  className="absolute left-0 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-primary/80 to-primary/20"
                />

                <div className="relative pl-3">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary/70">
                        {phase.phase}
                      </div>
                      <div className="text-sm font-semibold text-foreground">
                        {phase.activity}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {phase.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 8 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-primary/20 bg-primary/5 px-6 py-4"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
            <Workflow className="h-3.5 w-3.5" />
            Tools
          </div>
          <div className="flex flex-wrap gap-2">
            {["ChatGPT", "Claude", "GitHub Copilot", "Playwright MCP"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-card px-2.5 py-1 text-xs font-medium text-foreground/85"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
