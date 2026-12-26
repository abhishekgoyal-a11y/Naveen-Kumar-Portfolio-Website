export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "cashstar-ecommerce",
    name: "CashStar — E-commerce",
    description:
      "E-commerce QA on cashstar.com — 100+ test scenarios, 50+ Playwright scripts in JavaScript with POM and Playwright MCP, plus Cucumber BDD for business-critical workflows.",
    approach: [
      "100+ test scenarios from business requirements, user stories, and acceptance criteria",
      "50+ Playwright scripts with Page Object Model and Playwright MCP",
      "Cucumber BDD with Gherkin feature files and step definitions",
      "AI-assisted authoring with ChatGPT, Claude, and GitHub Copilot",
      "Git + JIRA + Agile Scrum for version control and sprint delivery",
    ],
    impact:
      "Improved test coverage and reduced repetitive manual testing across CashStar e-commerce workflows.",
    tech: ["Playwright", "JavaScript", "Page Object Model", "Playwright MCP", "Cucumber", "ChatGPT", "GitHub Copilot"],
  },
  {
    id: "caredirector-finance-healthcare",
    name: "CareDirector — Finance & Healthcare",
    description:
      "Selenium + Java + TestNG + Cucumber framework for CareDirector across OneAdvanced and Indium — 150+ automated cases, Rest Assured API, and JMeter performance validation.",
    approach: [
      "150+ Selenium + Java test cases with TestNG + Cucumber BDD + POM",
      "20+ REST API endpoints validated with Rest Assured (GET / POST / PUT / DELETE)",
      "JMeter load and stress testing with varying virtual user loads",
      "30+ BDD business scenarios with Gherkin + step definitions",
      "Reusable methods, page classes, annotations, and data-driven patterns",
    ],
    impact:
      "50% test coverage improvement · 40% testing cycle time cut · 70% testing efficiency gain · 60% post-release defect reduction.",
    tech: ["Selenium WebDriver", "Java", "TestNG", "Cucumber", "Rest Assured", "JMeter", "Page Object Model"],
  },
  {
    id: "american-standard-sharepoint",
    name: "American Standard — Lotus Notes → SharePoint 2013 Migration",
    description:
      "Retail / POS QA for a Lotus Notes to SharePoint 2013 migration — 6 modules (LWTA, PLC, PO Workflow, SIRF Workflow, Off-Shell Merchandising, Showroom Audit) with data mapping, API, and SQL validation.",
    approach: [
      "Requirement analysis and 100+ test scenarios + cases",
      "Manual testing across 6 key application modules",
      "Data mapping, record comparison, and integrity checks",
      "Postman API validation across GET / POST / PUT / DELETE",
      "30+ SQL queries for data validation and discrepancy identification",
      "Functional, regression, smoke, sanity, and integration testing",
    ],
    impact:
      "Supported successful application migration with validated data accuracy and system stability.",
    tech: ["Manual Testing", "Postman", "SQL", "JIRA", "SharePoint 2013"],
  },
  {
    id: "adobe-data-layer",
    name: "Adobe Data Layer Events Automation",
    description:
      "Automated Adobe Data Layer events for 4 major events — helping the Adobe Analytics team catch early tracking issues.",
    approach: [
      "Automation of Adobe Data Layer event firing",
      "Validation of event payloads for the Adobe Analytics team",
      "Early detection of tracking regressions",
    ],
    impact:
      "Helped Adobe Analytics catch tracking issues early, before release cycles.",
    tech: ["Adobe Data Layer", "Adobe Analytics", "Automation"],
  },
];
