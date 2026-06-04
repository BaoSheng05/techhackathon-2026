import type { RoleCategory } from "@/types/jd";

export const vaguePhrases = [
  "assist in various tasks",
  "ad hoc",
  "fast-paced environment",
  "dynamic environment",
  "wear many hats",
  "any other tasks assigned",
];

export const mentorSignals = ["mentor", "supervisor", "training", "guidance", "weekly check-in", "senior engineer"];

export const salarySignals = ["salary", "allowance", "stipend", "RM", "paid internship", "monthly allowance"];

export const kpiSignals = ["deliverable", "outcome", "target", "month 1", "month 3", "KPI", "expected output"];

export const scamLikeSignals = [
  "urgent hiring",
  "high income",
  "no experience needed",
  "overseas",
  "passport",
  "accommodation provided",
  "WhatsApp only",
  "limited slots",
];

export const exploitationSignals = [
  "unpaid",
  "overtime",
  "weekend",
  "must be available anytime",
  "flexible hours",
  "work under pressure",
  "hustle",
];

export const learningSignals = [
  "learn",
  "learning",
  "training",
  "mentorship",
  "mentor",
  "guidance",
  "project",
  "portfolio",
  "feedback",
  "weekly check-in",
];

export const roleCategoryPatterns: Record<RoleCategory, string[]> = {
  coding: ["coding", "code", "developer", "software", "frontend", "backend", "api", "react", "python", "java"],
  design: ["design", "designer", "ui", "ux", "figma", "prototype", "creative"],
  marketing: ["marketing", "campaign", "social media", "content", "seo", "brand", "copywriting"],
  sales: ["sales", "lead generation", "cold call", "client acquisition", "business development"],
  admin: ["admin", "administrative", "filing", "data entry", "schedule", "coordinate", "documentation"],
  data: ["data", "analytics", "sql", "spreadsheet", "dashboard", "reporting", "metrics", "machine learning"],
};

export const translationPatterns = [
  {
    phrase: "Fast-paced environment",
    translation: "Tasks may change quickly and guidance may be limited.",
  },
  {
    phrase: "Assist in data-driven decision making",
    translation:
      "This may involve cleaning spreadsheets, preparing charts, and summarizing metrics. It may not involve machine learning.",
  },
  {
    phrase: "Handle multiple responsibilities",
    translation: "This may indicate role overload across departments.",
  },
  {
    phrase: "Ad hoc",
    translation: "The day-to-day scope may not be clearly planned yet.",
  },
  {
    phrase: "Wear many hats",
    translation: "The role may stretch across several functions, so students should clarify priorities and support.",
  },
];
