import fs from "fs";
import path from "path";

// Load environment variables from local .env files
function loadEnv() {
  const cwd = process.cwd();
  for (const file of [".env.local", ".env"]) {
    const filePath = path.join(cwd, file);
    if (fs.existsSync(filePath)) {
      try {
        const content = fs.readFileSync(filePath, "utf8");
        content.split(/\r?\n/).forEach((line) => {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith("#")) return;
          const eqIdx = trimmed.indexOf("=");
          if (eqIdx === -1) return;
          const key = trimmed.substring(0, eqIdx).trim();
          let value = trimmed.substring(eqIdx + 1).trim();
          // Strip surrounding quotes if present
          if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
          ) {
            value = value.substring(1, value.length - 1);
          }
          if (!process.env[key]) {
            process.env[key] = value;
          }
        });
        break;
      } catch {
        // Ignore read errors
      }
    }
  }
}

loadEnv();

const OPENAI_EMBEDDING_MODEL = "text-embedding-3-small";

const jobs = [
  ["intern-data-mentor", "Beginner Data Analyst Intern", "NovaGrid Analytics", "Beginner-friendly data internship with mentor support, weekly check-ins, clear dashboard tasks, SQL, spreadsheet cleaning, and monthly allowance.", ["data", "beginner", "mentor", "sql", "dashboard", "clear tasks", "paid", "analytics"], 88, 86, 82, "Low", "Low", "Ideal Internship"],
  ["intern-frontend-dashboard", "Frontend Dashboard Intern", "NovaGrid Analytics", "Build React dashboard modules, fix UI bugs, document component behavior, and explain API data flow with senior engineer guidance.", ["frontend", "react", "dashboard", "api", "mentor", "documentation", "software"], 84, 80, 78, "Low", "Low", "Ideal Internship"],
  ["intern-ai-support", "AI Support Intern", "Summit Talent Labs", "Support AI experiments, clean datasets, evaluate model outputs, and explain confusion matrix results. Training details should be clarified.", ["ai", "machine learning", "data cleaning", "model evaluation", "clarify mentor"], 49, 62, 72, "High", "Low", "High-Risk High-Growth"],
  ["intern-growth-generalist", "Growth Generalist Intern", "Orbit Commerce Studio", "Fast-changing role covering campaign reporting, content, sales support, admin coordination, marketplace data, and ad hoc tasks.", ["growth", "marketing", "sales", "admin", "data", "role overload", "ad hoc"], 61, 52, 58, "Medium", "Medium", "Clarify First"],
  ["intern-backend-api", "Backend API Intern", "CloudLane Systems", "Design simple API endpoints, validate requests, write tests, document error states, and review implementation with a backend mentor.", ["backend", "api", "mentor", "testing", "documentation", "software", "clear kpi"], 76, 78, 74, "Low", "Low", "Ideal Internship"],
  ["intern-operations-safe", "Operations Documentation Intern", "HarborOps Studio", "Document workflows, prepare meeting notes, organize SOPs, and support operations team with clear weekly deliverables.", ["operations", "documentation", "safe", "clear tasks", "low growth", "communication"], 73, 75, 60, "Low", "Low", "Safe but Low Growth"],
  ["intern-urgent-overseas", "Overseas Business Intern", "Summit Talent Labs", "Urgent hiring, high income, no experience needed, overseas travel, passport details, accommodation provided, WhatsApp only, limited slots.", ["urgent hiring", "high income", "passport", "whatsapp only", "scam-like", "overseas"], 35, 28, 30, "High", "High", "Avoid"],
  ["intern-product-research", "Product Research Intern", "CivicBridge Labs", "Interview users, synthesize feedback, write insight reports, and present product recommendations with guidance from a product manager.", ["product", "research", "communication", "mentor", "presentation", "user interviews"], 79, 77, 71, "Low", "Low", "Ideal Internship"],
];

const candidates = [
  ["cand-ax19", "Anonymous Candidate AX19", 84, ["React", "Dashboarding", "GitHub Documentation"], "Frontend UI Debugging fingerprint with documented dashboard data flow.", "Structured Technical Builder", ["Frontend Dashboard Intern", "Software Intern"], "Strong UI proof, dashboard debugging, Git documentation, and clear project explanation."],
  ["cand-dq42", "Anonymous Candidate DQ42", 78, ["Python", "SQL", "Data Cleaning"], "Python Data Cleaning proof with SQL Insight challenge and basic business explanation.", "Independent Problem Solver", ["Data Analyst Intern", "AI Support Intern"], "Python, SQL, data cleaning, spreadsheet quality checks, and project explanation evidence."],
  ["cand-pm07", "Anonymous Candidate PM07", 71, ["Communication", "Leadership", "Product Thinking"], "Project Explanation challenge with user research synthesis.", "Collaborative Communicator", ["Product Operations Intern", "UX Research Intern"], "Good project storytelling, communication, product framing, and stakeholder-ready summaries."],
  ["cand-bk31", "Anonymous Candidate BK31", 69, ["Backend API", "Java", "GitHub Documentation"], "Backend API Design challenge covering validation and error states.", "Independent Problem Solver", ["Backend API Intern", "QA Engineer Intern"], "API design proof, Java basics, documentation, tests, and debugging persistence."],
  ["cand-ml55", "Anonymous Candidate ML55", 75, ["Machine Learning", "Python", "Data Cleaning"], "Wine quality model evaluation with confusion matrix explanation.", "Guided Builder", ["AI Support Intern", "Data Preparation Intern"], "Machine learning coursework, model evaluation, feature selection, and data cleaning proof."],
  ["cand-cm88", "Anonymous Candidate CM88", 73, ["Communication", "GitHub Documentation", "Presentation Storytelling"], "Recorded project demo explaining problem, action, result, and learning.", "Cross-Functional Adapter", ["Product Intern", "Business Analyst Intern"], "Strong explanation, stakeholder communication, documentation, and portfolio presentation proof."],
];

const knowledge = [
  ["knowledge-red-flags", "Internship Red Flags", "Risk Signals", "Possible red flags include vague scope, no mentor, missing stipend, excessive ad hoc duties, weekend expectations, and unclear deliverables.", ["red flags", "vague", "mentor", "stipend", "ad hoc"]],
  ["knowledge-scam-signals", "Scam-like Job Signals", "Risk Signals", "Scam-like risk signals may include urgent hiring, high income claims, no experience needed, passport requests, WhatsApp-only communication, and limited slots.", ["scam-like", "urgent hiring", "passport", "whatsapp only", "limited slots"]],
  ["knowledge-kpi-clarity", "KPI Clarity", "JD Quality", "Clear KPIs mention deliverables, expected output, month 1 goals, month 3 goals, targets, or measurable outcomes.", ["kpi", "deliverables", "month 1", "month 3", "expected output"]],
  ["knowledge-mentor-signal", "Mentor Signal", "Learning Value", "Mentor signal improves internship quality when a supervisor, senior engineer, training plan, guidance, or weekly check-in is clearly named.", ["mentor", "supervisor", "training", "guidance", "weekly check-in"]],
  ["knowledge-salary-transparency", "Salary Transparency", "Trust Signals", "Salary transparency means the JD clearly states stipend, allowance, monthly allowance, paid internship terms, or RM amount.", ["salary", "stipend", "allowance", "paid internship", "RM"]],
  ["knowledge-role-overload", "Role Overload", "JD Risk", "Role overload appears when one internship combines coding, design, marketing, sales, admin, and data work without clear priorities.", ["role overload", "coding", "design", "marketing", "sales", "admin", "data"]],
  ["knowledge-fast-paced", "Fast-paced Environment Translation", "Reality Translation", "Fast-paced environment may mean tasks change quickly and guidance may be limited. Students should ask how priorities are set.", ["fast-paced environment", "unclear responsibilities", "guidance", "priorities"]],
  ["knowledge-data-driven", "Data-driven Decision Making Translation", "Reality Translation", "Assist in data-driven decision making may involve cleaning spreadsheets, preparing charts, and summarizing metrics, not necessarily machine learning.", ["data-driven", "spreadsheets", "charts", "metrics", "machine learning"]],
  ["knowledge-mentor-questions", "Questions About Mentor Support", "Questions", "Students should ask who supervises the intern, how often check-ins happen, and what support exists when tasks are unclear.", ["questions", "mentor", "check-ins", "support", "unclear tasks"]],
  ["knowledge-portfolio-proof", "Portfolio Evidence", "Proof", "Strong internships produce portfolio evidence such as dashboards, documented features, cleaned datasets, project demos, or insight reports.", ["portfolio", "proof", "dashboard", "documented features", "insight reports"]],
];

validateEnv();

const jobRows = await embedRows(jobs.map(([id, title, company, description, tags, trustScore, jdClarityScore, studentFitScore, ghostJobRisk, exploitationRisk, internshipValueLabel]) => ({
  id,
  title,
  company,
  description,
  tags,
  trust_score: trustScore,
  jd_clarity_score: jdClarityScore,
  student_fit_score: studentFitScore,
  ghost_job_risk: ghostJobRisk,
  exploitation_risk: exploitationRisk,
  internship_value_label: internshipValueLabel,
  embeddingText: [title, company, description, tags.join(", "), internshipValueLabel].join("\n"),
})));
const candidateRows = await embedRows(candidates.map(([id, anonymousName, proofPathScore, provenSkills, strongestProof, workstyleDNA, bestFitRoles, summary]) => ({
  id,
  anonymous_name: anonymousName,
  proof_path_score: proofPathScore,
  proven_skills: provenSkills,
  strongest_proof: strongestProof,
  workstyle_dna: workstyleDNA,
  best_fit_roles: bestFitRoles,
  summary,
  embeddingText: [anonymousName, provenSkills.join(", "), strongestProof, workstyleDNA, bestFitRoles.join(", "), summary].join("\n"),
})));
const knowledgeRows = await embedRows(knowledge.map(([id, title, category, content, tags]) => ({
  id,
  title,
  category,
  content,
  tags,
  embeddingText: [title, category, content, tags.join(", ")].join("\n"),
})));

await upsert("proofpath_jobs", jobRows);
await upsert("proofpath_candidates", candidateRows);
await upsert("proofpath_knowledge_chunks", knowledgeRows);

console.log("Seeded semantic search embeddings for jobs, candidates, and knowledge chunks.");

async function embedRows(rows) {
  const embeddings = await createEmbeddings(rows.map((row) => row.embeddingText));
  return rows.map((row, index) => {
    const rowWithoutEmbeddingText = { ...row };
    delete rowWithoutEmbeddingText.embeddingText;

    return {
      ...rowWithoutEmbeddingText,
      embedding: embeddings[index],
    };
  });
}

async function createEmbeddings(inputs) {
  const response = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: OPENAI_EMBEDDING_MODEL,
      input: inputs,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI embeddings request failed with status ${response.status}.`);
  }

  const json = await response.json();
  return json.data.sort((a, b) => a.index - b.index).map((item) => item.embedding);
}

async function upsert(table, rows) {
  const response = await fetch(`${process.env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/${table}?on_conflict=id`, {
    method: "POST",
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify(rows),
  });

  if (!response.ok) {
    throw new Error(`Supabase upsert into ${table} failed with status ${response.status}: ${await response.text()}`);
  }
}

function validateEnv() {
  const missing = ["OPENAI_API_KEY", "SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"].filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variable(s): ${missing.join(", ")}`);
  }
}
