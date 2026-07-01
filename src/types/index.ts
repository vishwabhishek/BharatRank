export interface JobDescription {
  title: string;
  company: string;
  location: string;
  must_have_skills: string[];
  nice_to_have_skills: string[];
  raw_text: string;
}

export interface Evidence {
  skill: string;
  proof: string;
  confidence: number; // Percentage or fraction (0-100 or 0-1)
}

export interface Candidate {
  id: string;
  name: string;
  headline_from_resume: string;
  location: string;
  education: string;
  resume_language: string;
  github: string;
  years_experience: number;
  extracted_skills: string[];
  evidence: Evidence[];
  career_path: 'linear' | 'non_linear';
  career_note: string;
  rank_score: number; // Verified rank score (0-100)
  rank_reason: string; // One sentence citation
  keyword_match_score_baseline: number; // Unverified keyword-based baseline (0-100)
}

export interface BharatRankDataset {
  job_description: JobDescription;
  candidates: Candidate[];
}
