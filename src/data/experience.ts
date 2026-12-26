export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Senior Engineer — Quality Engineering",
    company: "Altimetrik · Project: cashstar.com (E-commerce)",
    period: "Dec 2024 – Jun 2026",
    summary:
      "QA on cashstar.com e-commerce platform — 100+ test scenarios, 50+ Playwright scripts (JavaScript) with POM and Playwright MCP, Cucumber BDD with Gherkin, and AI-assisted authoring with ChatGPT / Claude / Copilot.",
    achievements: [
      "Analyzed business requirements, user stories, and acceptance criteria for e-commerce workflows — designing and executing 100+ test scenarios and test cases to ensure functional coverage and business requirement compliance.",
      "Performed manual testing of CashStar modules — client information management, care records, case management, and workflow validations — identifying and reporting functional defects across 4+ key modules.",
      "Developed and maintained 50+ Playwright automation scripts using JavaScript, covering business-critical scenarios and end-to-end workflows to improve test coverage and reduce repetitive manual testing.",
      "Implemented Page Object Model (POM), reusable automation methods, and Playwright MCP — improving test maintainability, browser interaction, and automation execution efficiency.",
      "Implemented Cucumber BDD with Gherkin feature files and step definitions — automating critical business scenarios and improving collaboration between QA, developers, and business stakeholders.",
      "Leveraged ChatGPT, Claude, and GitHub Copilot to accelerate test case generation, automation script development, test scenario analysis, and debugging — improving QA productivity.",
      "Utilized Git, Jira, and Agile Scrum methodologies for version control, sprint testing, defect tracking, retesting, regression testing, and QA status reporting throughout the SDLC.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Playwright", "JavaScript", "Page Object Model", "Playwright MCP"] },
      { label: "BDD", items: ["Cucumber", "Gherkin"] },
      { label: "AI Tools", items: ["ChatGPT", "Claude", "GitHub Copilot"] },
      { label: "Tools", items: ["Git", "JIRA"] },
    ],
  },
  {
    role: "Senior Test Engineer",
    company: "OneAdvanced · Indium · Project: CareDirector (Finance and Healthcare)",
    period: "Nov 2018 – Oct 2023",
    summary:
      "Framework-first Selenium + Java automation on CareDirector across OneAdvanced (Aug 2022 – Oct 2023) and Indium Softwares (Nov 2018 – Aug 2022) — 150+ automated cases with TestNG + Cucumber + POM, Rest Assured API, JMeter performance.",
    achievements: [
      "Automated 150+ test cases using Selenium with Java — applying TestNG, Cucumber (BDD), and Page Object Model.",
      "Contributed to automation framework development — improving test coverage by 50% and reducing testing cycle time by 40%.",
      "Improved testing efficiency by 70% and reduced post-release defects by 60% through automation of repetitive scenarios.",
      "Implemented Page Object Model (POM) with reusable methods and page classes — utilizing TestNG annotations, assertions, and data-driven testing to develop and maintain 50+ automation scripts, improving test reusability and execution efficiency.",
      "Performed API testing using REST Assured with Java — validating GET, POST, PUT, and DELETE requests across 20+ REST API endpoints, covering status codes, response bodies, headers, and JSON payloads.",
      "Conducted performance testing using Apache JMeter — executing load and stress tests with varying virtual user loads to evaluate application response times, system stability, and performance bottlenecks.",
      "Implemented Cucumber BDD using Gherkin feature files and step definitions — automating 30+ business scenarios and improving test readability and collaboration between technical and business teams.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Selenium WebDriver", "Java", "TestNG", "Cucumber", "Page Object Model"] },
      { label: "API", items: ["REST Assured", "Postman"] },
      { label: "Performance", items: ["JMeter"] },
      { label: "Tools", items: ["JIRA"] },
    ],
  },
  {
    role: "QA Engineer — American Standard (Retail / POS)",
    company: "Avasoft · Geewiz Tech",
    period: "Mar 2015 – Jul 2017",
    summary:
      "QA for a Lotus Notes → SharePoint 2013 migration for American Standard Retail / POS — functional, API, and SQL validation across 6+ key modules.",
    achievements: [
      "Analyzed business requirements and functional specifications for the migration of the existing Lotus Notes application to SharePoint 2013 — covering 6+ business workflows and functional areas.",
      "Prepared and executed 100+ test scenarios and test cases — including test data preparation — to validate migrated application functionalities and business requirements.",
      "Performed manual testing across 6 key application modules — LWTA, Project Life Cycle (PLC), PO Workflow, SIRF Workflow, Off-Shell Merchandising, and Showroom Audit.",
      "Validated data migration from Lotus Notes to SharePoint 2013 by performing data mapping, record comparisons, and integrity checks to ensure data accuracy, completeness, and consistency.",
      "Performed API testing using Postman across GET, POST, PUT, and DELETE methods — validating HTTP status codes, response headers, and JSON response payloads.",
      "Executed 30+ SQL queries to validate database records, verify migrated data, perform data comparisons, and identify data discrepancies.",
      "Conducted functional, regression, smoke, sanity, and integration testing to ensure application stability and existing functionality after migration.",
      "Identified, documented, and tracked defects using Jira — performed defect retesting and collaborated with developers and business stakeholders to support successful application migration and delivery.",
    ],
    stackGroups: [
      { label: "Platforms", items: ["Lotus Notes", "SharePoint 2013"] },
      { label: "Testing", items: ["Functional", "Regression", "Smoke", "Sanity", "Integration"] },
      { label: "API", items: ["Postman"] },
      { label: "Database", items: ["SQL"] },
      { label: "Tools", items: ["JIRA"] },
    ],
  },
];
