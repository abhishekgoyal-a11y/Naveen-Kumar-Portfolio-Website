export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Engineering",
    institution: "RMK College of Engineering and Technology, Chennai",
    period: "",
  },
];

export const certifications: Certification[] = [];

export const achievements: Achievement[] = [
  {
    title: "Rising Star Award — Indium Softwares (2019)",
    detail: "For supporting smooth releases with minimal defects.",
  },
  {
    title: "Ace Tester of the Quarter — Indium Softwares (Aug 2021)",
  },
  {
    title: "Star Performer — One Advanced (2023)",
    detail: "For on-time delivery and test quality.",
  },
  {
    title: "150+ Test Cases Automated",
    detail:
      "Selenium Java + Playwright — contributing to improved test coverage, execution efficiency, and regression stability.",
  },
  {
    title: "40% Cycle Time Reduction · 50% Coverage · 60% Defect Cut",
    detail:
      "Through automation initiatives across CareDirector and e-commerce programs.",
  },
  {
    title: "Adobe Data Layer Automation",
    detail:
      "Automated 4 major Adobe Data Layer events — helping Adobe Analytics catch issues early.",
  },
];
