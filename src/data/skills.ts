export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "testing",
    title: "Testing",
    skills: [
      "Manual Testing",
      "Functional Testing",
      "Regression Testing",
      "Integration Testing",
      "End-to-End Testing",
      "API Testing",
      "Performance Testing",
      "Database Testing",
    ],
  },
  {
    id: "automation",
    title: "Automation",
    skills: [
      "Java",
      "Selenium WebDriver",
      "Playwright",
      "JavaScript",
      "TestNG",
      "Cucumber",
      "Page Object Model",
    ],
  },
  {
    id: "api-performance",
    title: "API & Performance",
    skills: [
      "Postman",
      "Rest Assured",
      "REST APIs",
      "GraphQL",
      "JMeter",
    ],
  },
  {
    id: "platforms",
    title: "Platforms",
    skills: [
      "JIRA",
      "Zephyr",
      "TestRail",
      "ALM",
      "Jenkins",
      "GitHub",
      "Bitbucket",
      "MySQL",
      "Adobe Commerce (Magento)",
    ],
  },
  {
    id: "methodologies",
    title: "Methodologies & Practices",
    skills: ["Agile", "Scrum", "STLC", "Defect Life Cycle", "CI/CD", "Jenkins"],
  },
  {
    id: "ai-tools",
    title: "AI-Assisted Tools",
    skills: ["ChatGPT", "GitHub Copilot", "Playwright MCP"],
  },
];
