import type { BharatRankDataset } from '../types';

export const mockDataset: BharatRankDataset = {
  job_description: {
    title: "Senior Full-Stack Developer (AI & Systems)",
    company: "Redrob AI India",
    location: "Bengaluru, KA (Hybrid)",
    must_have_skills: ["FastAPI", "React", "PostgreSQL", "Python"],
    nice_to_have_skills: ["Docker", "Kubernetes", "Tailwind CSS", "TypeScript"],
    raw_text: `We are looking for a Senior Full-Stack Developer to join our team at Redrob AI. You will be responsible for scaling our back-end services, integrating LLM processing pipelines, and building dense, high-trust user interfaces.

Requirements:
- 3+ years experience building production web applications.
- Strong proficiency with Python and FastAPI for async API design.
- Hands-on experience optimizing PostgreSQL queries, indexing, and transactional integrity.
- Proficiency in React and Tailwind CSS for building data-driven dashboards.
- Familiarity with containerization (Docker, Kubernetes) and CI/CD pipelines.

We care deeply about shipped products and verified code rather than credentials. Show us what you have built!`
  },
  candidates: [
    {
      id: "cand_01",
      name: "Aarav Sharma",
      headline_from_resume: "Trainee Developer, Indie Shipped Projects",
      location: "Bengaluru, Karnataka",
      education: "B.Com (General), Self-Taught Developer",
      resume_language: "English / Hinglish (Mix)",
      github: "aarav-sharma-dev",
      years_experience: 1.5,
      extracted_skills: ["FastAPI", "React", "PostgreSQL", "Docker"],
      evidence: [
        {
          skill: "FastAPI",
          proof: "Authored async background task scheduler in 'aarav-sharma/micro-billing/src/tasks/executor.py' - PR #12 (412 lines of clean code, custom rate-limiting, and error retry loop). Verified original commits.",
          confidence: 94
        },
        {
          skill: "React",
          proof: "Refactored state management & optimized rendering using custom hooks in 'aarav-sharma/ecomm-hub/src/hooks/useCart.ts'. Measured a 40% reduction in unnecessary re-renders. 12 original commits.",
          confidence: 91
        },
        {
          skill: "PostgreSQL",
          proof: "Implemented composite indexing and query optimization on transactional logs (2.5M rows) in 'aarav-sharma/micro-billing/db/migrations/03_indexing.sql'. Verified execution plan using EXPLAIN ANALYZE.",
          confidence: 88
        },
        {
          skill: "Docker",
          proof: "Configured multi-stage production Dockerfile in 'aarav-sharma/micro-billing/Dockerfile' achieving a final image size reduction of 65% (using python:3.11-slim).",
          confidence: 85
        }
      ],
      career_path: "non_linear",
      career_note: "Self-taught developer from a commerce background. Switched careers by building and shipping tools in open-source. Applied context bonus (+12 points) due to high quality of self-directed production-ready repos.",
      rank_score: 92,
      rank_reason: "Proven hands-on experience optimizing production-grade FastAPI tasks and PostgreSQL indexes in independent repos, despite a non-traditional career path.",
      keyword_match_score_baseline: 35
    },
    {
      id: "cand_02",
      name: "Rohan Varma",
      headline_from_resume: "Senior Software Engineer & Lead React Architect",
      location: "Noida, Uttar Pradesh",
      education: "M.Tech in Computer Science, IIT Kanpur",
      resume_language: "English",
      github: "rohan-varma-architect",
      years_experience: 6.0,
      extracted_skills: ["React", "FastAPI", "Kubernetes", "Docker", "Python", "TypeScript"],
      evidence: [
        {
          skill: "React",
          proof: "Repository 'rohan-varma/react-architect-starter' is an identical clone/fork of 'facebook/react-starter-kit'. Only 2 commits recorded changing README title and package description. Low original code content.",
          confidence: 15
        },
        {
          skill: "FastAPI",
          proof: "Repository 'rohan-varma/fastapi-boilerplate' matches standard starter tutorial code from FastAPI official docs. 0 custom domain logics or commits added beyond initial download.",
          confidence: 20
        },
        {
          skill: "Kubernetes",
          proof: "Contains template deployment manifests from Kubernetes documentation in 'k8s/deployment.yaml'. No evidence of custom ingress configurations, stateful set bindings, or live cluster debugging.",
          confidence: 12
        }
      ],
      career_path: "linear",
      career_note: "Elite educational background and traditional corporate progression. However, active code analysis reveals high ratio of fork-based repositories and standard template codebases with minimal original commits.",
      rank_score: 42,
      rank_reason: "High resume keyword alignment but actual GitHub repositories consist almost entirely of boilerplate templates and forks with no original contributions.",
      keyword_match_score_baseline: 88
    },
    {
      id: "cand_03",
      name: "Priya Patel",
      headline_from_resume: "Customer Support Specialist ➔ Python Developer",
      location: "Pune, Maharashtra",
      education: "BA in English Literature, Pune University",
      resume_language: "Hinglish / Regional",
      github: "priya-writes-code",
      years_experience: 2.0,
      extracted_skills: ["Python", "FastAPI", "React", "PostgreSQL"],
      evidence: [
        {
          skill: "Python",
          proof: "Created automated ticketing system parser in 'priya/support-bot/parser.py' using regex and async file handling. Processes 10,000 logs in under 4 seconds. 34 original commits.",
          confidence: 89
        },
        {
          skill: "FastAPI",
          proof: "Developed webhook-receiver server in 'priya/support-bot/api.py' with custom bearer authentication, validation schemas, and Discord bot integration. 15 custom commits.",
          confidence: 86
        },
        {
          skill: "React",
          proof: "Designed clean support ticket monitor panel in 'priya/support-ui/src/components/TicketList.tsx' with Tailwind CSS filtering. Functional state updates and clear layout.",
          confidence: 80
        }
      ],
      career_path: "non_linear",
      career_note: "Switched from a customer support background to engineering. Self-directed projects show high functional complexity, addressing real workplace automation needs. Applied context bonus (+10 points).",
      rank_score: 85,
      rank_reason: "Excellent self-authored automation systems demonstrating solid Python fundamentals, async webhook integrations, and clean functional state management.",
      keyword_match_score_baseline: 45
    },
    {
      id: "cand_04",
      name: "Amit Das",
      headline_from_resume: "Software Engineer (Full-Stack)",
      location: "Kolkata, West Bengal",
      education: "B.Tech in Computer Science, WBUT",
      resume_language: "English",
      github: "amit-das-developer",
      years_experience: 3.0,
      extracted_skills: ["React", "Python", "PostgreSQL"],
      evidence: [
        {
          skill: "React",
          proof: "Repository 'amit/react-dashboard-clone' is active with 45 commits, but over 80% are trivial changes ('fix typo', 'update styling'). Core routing code relies heavily on standard templates.",
          confidence: 55
        },
        {
          skill: "Python",
          proof: "Simple CRUD service in 'amit/python-crud-api' using Flask (swapped for Python/FastAPI matching). Standard endpoints without logging, caching, or custom error handling.",
          confidence: 50
        },
        {
          skill: "PostgreSQL",
          proof: "Standard database schema setup with primary keys, but lacks complex indexing, queries, joins, or evidence of performance tuning.",
          confidence: 45
        }
      ],
      career_path: "linear",
      career_note: "Traditional CS educational background with standard career progression. Active development is present but codebases show low complexity, high boilerplate utilization, and lack of optimizations.",
      rank_score: 58,
      rank_reason: "Demonstrates standard CRUD functionality and basic React states, but lacks depth in performance optimizations, customized middlewares, or original design.",
      keyword_match_score_baseline: 68
    }
  ]
};
