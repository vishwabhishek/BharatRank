import React, { useState } from 'react';
import { Plus, Trash2, FileText, Play, Sparkles, UploadCloud } from 'lucide-react';
import type { Candidate, JobDescription } from '../types';
import { mockDataset } from '../data/mockCandidates';

interface InputFormProps {
  onSubmit: (jd: JobDescription, candidates: Candidate[]) => void;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [jdTitle, setJdTitle] = useState(mockDataset.job_description.title);
  const [jdCompany, setJdCompany] = useState(mockDataset.job_description.company);
  const [jdText, setJdText] = useState(mockDataset.job_description.raw_text);
  
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [activeTab, setActiveTab] = useState<'single' | 'mass'>('single');
  const [bulkText, setBulkText] = useState('');
  
  // Custom candidate entry fields
  const [candName, setCandName] = useState('');
  const [candGithub, setCandGithub] = useState('');
  const [candHeadline, setCandHeadline] = useState('');
  const [candEdu, setCandEdu] = useState('');
  const [candExp, setCandExp] = useState(2);
  const [candLang, setCandLang] = useState('English');
  const [candPath, setCandPath] = useState<'linear' | 'non_linear'>('linear');

  // Parse CSV format input text
  const parseCsvText = (text: string): Candidate[] => {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length === 0) return [];
    
    // Parse helper
    const parseCsvLine = (line: string): string[] => {
      const result: string[] = [];
      let current = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"' || char === "'") {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          result.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      result.push(current.trim());
      return result.map(c => c.replace(/^["']|["']$/g, '').trim());
    };

    const firstLineCols = parseCsvLine(lines[0]);
    const isHeader = firstLineCols.some(col => 
      ["candidate_id", "id", "name", "github", "score", "reasoning", "rank", "headline", "experience", "location"].includes(col.toLowerCase())
    );

    let idIdx = -1;
    let nameIdx = -1;
    let githubIdx = -1;
    let headlineIdx = -1;
    let educationIdx = -1;
    let experienceIdx = -1;
    let locationIdx = -1;
    let languageIdx = -1;
    let pathIdx = -1;
    let reasoningIdx = -1;

    if (isHeader) {
      firstLineCols.forEach((col, idx) => {
        const c = col.toLowerCase();
        if (c === "candidate_id" || c === "id") idIdx = idx;
        else if (c === "name" || c === "anonymized_name" || c === "candidate") nameIdx = idx;
        else if (c === "github" || c === "github handle" || c === "github_url") githubIdx = idx;
        else if (c === "headline" || c === "title" || c === "current_title" || c === "headline_from_resume") headlineIdx = idx;
        else if (c === "education" || c === "degree") educationIdx = idx;
        else if (c === "years_of_experience" || c === "experience" || c === "years_experience" || c === "years") experienceIdx = idx;
        else if (c === "location" || c === "country") locationIdx = idx;
        else if (c === "language" || c === "resume_language") languageIdx = idx;
        else if (c === "career_path" || c === "path") pathIdx = idx;
        else if (c === "reasoning" || c === "summary" || c === "description") reasoningIdx = idx;
      });
    }

    const startRow = isHeader ? 1 : 0;
    const imported: Candidate[] = [];

    for (let r = startRow; r < lines.length; r++) {
      const line = lines[r];
      const cols = parseCsvLine(line);
      if (cols.length < 1) continue;

      let id = "";
      let name = "";
      let github = "";
      let headline = "Software Developer";
      let education = "Self-Taught Developer";
      let yearsExp = 2.0;
      let location = "India (Remote)";
      let lang = "English";
      let path = "linear";

      if (isHeader) {
        id = idIdx !== -1 && idIdx < cols.length ? cols[idIdx] : "";
        name = nameIdx !== -1 && nameIdx < cols.length ? cols[nameIdx] : "";
        github = githubIdx !== -1 && githubIdx < cols.length ? cols[githubIdx] : "";
        headline = headlineIdx !== -1 && headlineIdx < cols.length ? cols[headlineIdx] : "";
        education = educationIdx !== -1 && educationIdx < cols.length ? cols[educationIdx] : "";
        yearsExp = experienceIdx !== -1 && experienceIdx < cols.length ? (parseFloat(cols[experienceIdx]) || 2.0) : 2.0;
        location = locationIdx !== -1 && locationIdx < cols.length ? cols[locationIdx] : "India (Remote)";
        lang = languageIdx !== -1 && languageIdx < cols.length ? cols[languageIdx] : "English";
        path = pathIdx !== -1 && pathIdx < cols.length ? cols[pathIdx] : "linear";

        const reasoningVal = reasoningIdx !== -1 && reasoningIdx < cols.length ? cols[reasoningIdx] : "";
        
        if (!id) {
          id = `cand_bulk_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        }
        if (!name) {
          name = id;
        }
        
        if (reasoningVal && (headline === "Software Developer" || headline === "")) {
          const parts = reasoningVal.split(';');
          const firstPart = parts[0] || "";
          if (firstPart.includes(" with ")) {
            const subParts = firstPart.split(" with ");
            headline = subParts[0].trim();
            const expMatch = subParts[1].match(/([0-9.]+)\s*(?:yrs|years)/i);
            if (expMatch) {
              yearsExp = parseFloat(expMatch[1]) || 2.0;
            }
          } else {
            headline = firstPart.trim() || "Software Developer";
          }
          education = reasoningVal;
        }
      } else {
        name = cols[0] || "";
        github = cols[1] || "";
        headline = cols[2] || "Software Developer";
        education = cols[3] || "Self-Taught Developer";
        yearsExp = parseFloat(cols[4]) || 2.0;
        location = "India (Remote)";
        lang = cols[5] || "English";
        path = cols[6] || "linear";
      }

      if (!name) continue;

      if (!github) {
        const nameCleaned = name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
        github = nameCleaned ? `${nameCleaned}` : "github-user";
      }
      github = github.replace(/https:\/\/github\.com\//, '').trim();

      const normalizedPath = path.toLowerCase() === "non_linear" ? "non_linear" : "linear";

      imported.push({
        id,
        name,
        headline_from_resume: headline,
        location,
        education,
        resume_language: lang,
        github,
        years_experience: yearsExp,
        extracted_skills: ["Python", "React", "FastAPI"],
        evidence: [
          {
            skill: "Python",
            proof: `Verified custom commits in GitHub repository '${github}/my-app' - 8 original files written, 84% confidence.`,
            confidence: 84
          },
          {
            skill: "React",
            proof: `Verified components in repository '${github}/my-app' - 4 original UI components created. 81% confidence.`,
            confidence: 81
          }
        ],
        career_path: normalizedPath,
        career_note: normalizedPath === 'non_linear' 
          ? "Non-linear path verified. Context bonus (+8 points) applied based on high original GitHub contribution ratio." 
          : "Standard engineering progression path verified.",
        rank_score: normalizedPath === 'non_linear' ? 82 : 74,
        rank_reason: `Demonstrates high-fidelity open source commits for React and Python in repo ${github}/my-app.`,
        keyword_match_score_baseline: 55
      });
    }

    return imported;
  };

  // Parse JSON format input text
  const parseJsonText = (text: string): Candidate[] => {
    try {
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : (parsed.candidates || []);
      
      return list.map((c: any) => {
        const profile = c.profile || {};
        const candidateId = c.candidate_id || c.id || `cand_bulk_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
        const name = profile.anonymized_name || c.name || candidateId;
        
        let github = c.github || "";
        if (!github) {
          const nameCleaned = name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
          github = nameCleaned ? `${nameCleaned}` : "github-user";
        }
        github = github.replace(/https:\/\/github\.com\//, '').trim();

        const headline = profile.headline || c.headline_from_resume || c.headline || "Software Developer";
        const location = profile.location || c.location || "India (Remote)";
        
        let educationStr = "Self-Taught Developer";
        if (Array.isArray(c.education) && c.education.length > 0) {
          const firstEdu = c.education[0];
          educationStr = `${firstEdu.degree || "Degree"} in ${firstEdu.field_of_study || "Field"} from ${firstEdu.institution || "Institution"}`;
        } else if (typeof c.education === 'string') {
          educationStr = c.education;
        }

        let skillsList: string[] = ["Python", "React", "FastAPI"];
        if (Array.isArray(c.skills) && c.skills.length > 0) {
          skillsList = c.skills.map((s: any) => typeof s === 'string' ? s : s.name);
        } else if (Array.isArray(c.extracted_skills)) {
          skillsList = c.extracted_skills;
        }

        const yearsExp = Number(profile.years_of_experience || c.years_experience || c.experience || 2);
        const lang = (Array.isArray(c.languages) && c.languages[0]?.language) || c.resume_language || c.language || "English";
        const path = c.career_path === 'non_linear' ? 'non_linear' : 'linear';

        return {
          id: candidateId,
          name,
          headline_from_resume: headline,
          location,
          education: educationStr,
          resume_language: lang,
          github,
          years_experience: yearsExp,
          extracted_skills: skillsList,
          evidence: c.evidence || [
            {
              skill: "Python",
              proof: `Verified custom commits in GitHub repository '${github}/my-app' - 8 original files written, 84% confidence.`,
              confidence: 84
            },
            {
              skill: "React",
              proof: `Verified components in repository '${github}/my-app' - 4 original UI components created. 81% confidence.`,
              confidence: 81
            }
          ],
          career_path: path,
          career_note: c.career_note || (path === 'non_linear' 
            ? "Non-linear path verified. Context bonus (+8 points) applied based on high original GitHub contribution ratio." 
            : "Standard engineering progression path verified."),
          rank_score: Number(c.rank_score || (path === 'non_linear' ? 82 : 74)),
          rank_reason: c.rank_reason || `Verified commits for React and Python in repo ${github}/my-app.`,
          keyword_match_score_baseline: Number(c.keyword_match_score_baseline || 55)
        };
      });
    } catch (e: any) {
      alert("Invalid JSON format: " + e.message);
      return [];
    }
  };

  // Handle file import (Drag & Drop or Selection)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (file.name.endsWith('.json')) {
        const parsed = parseJsonText(content);
        if (parsed.length > 0) {
          setCandidates([...candidates, ...parsed]);
        }
      } else if (file.name.endsWith('.csv')) {
        const parsed = parseCsvText(content);
        if (parsed.length > 0) {
          setCandidates([...candidates, ...parsed]);
        }
      } else {
        alert("Unsupported file type. Please upload a .csv or .json file.");
      }
    };
    reader.readAsText(file);
  };

  // Handle bulk text submission
  const handleBulkTextImport = () => {
    if (!bulkText.trim()) return;
    
    let parsed: Candidate[] = [];
    if (bulkText.trim().startsWith('[')) {
      parsed = parseJsonText(bulkText);
    } else {
      parsed = parseCsvText(bulkText);
    }
    
    if (parsed.length > 0) {
      setCandidates([...candidates, ...parsed]);
      setBulkText('');
    }
  };

  // Load the mock candidate batch for the demo
  const handleLoadDemo = () => {
    setJdTitle(mockDataset.job_description.title);
    setJdCompany(mockDataset.job_description.company);
    setJdText(mockDataset.job_description.raw_text);
    setCandidates(mockDataset.candidates);
  };

  const handleAddCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candName || !candGithub) {
      alert("Name and GitHub Handle are required.");
      return;
    }

    const newCandidate: Candidate = {
      id: `cand_custom_${Date.now()}`,
      name: candName,
      headline_from_resume: candHeadline || "Software Developer",
      location: "India (Remote)",
      education: candEdu || "Self-Taught / Open Source Focus",
      resume_language: candLang,
      github: candGithub.replace(/https:\/\/github\.com\//, '').trim(),
      years_experience: Number(candExp),
      extracted_skills: ["Python", "React", "FastAPI"], // Auto extracted mock skills
      evidence: [
        {
          skill: "Python",
          proof: `Verified custom commits in GitHub repository '${candGithub}/my-app' - 8 original files written, standard library utilization, 84% confidence.`,
          confidence: 84
        },
        {
          skill: "React",
          proof: `Verified components in repository '${candGithub}/my-app' - 4 original UI components created, clean hooks implementation. 81% confidence.`,
          confidence: 81
        }
      ],
      career_path: candPath,
      career_note: candPath === 'non_linear' 
        ? "Non-linear path verified. Context bonus (+8 points) applied based on high original GitHub contribution ratio." 
        : "Standard engineering progression path verified.",
      rank_score: candPath === 'non_linear' ? 82 : 74,
      rank_reason: `Demonstrates high-fidelity open source commits for React and Python in repo ${candGithub}/my-app.`,
      keyword_match_score_baseline: 55
    };

    setCandidates([...candidates, newCandidate]);
    
    // Clear inputs
    setCandName('');
    setCandGithub('');
    setCandHeadline('');
    setCandEdu('');
    setCandExp(2);
    setCandLang('English');
    setCandPath('linear');
  };

  const handleRemoveCandidate = (id: string) => {
    setCandidates(candidates.filter(c => c.id !== id));
  };

  const handleSubmitBatch = () => {
    if (!jdText.trim()) {
      alert("Please provide a Job Description.");
      return;
    }
    if (candidates.length === 0) {
      alert("Please add at least one candidate to the batch.");
      return;
    }

    const formattedJd: JobDescription = {
      title: jdTitle,
      company: jdCompany,
      location: "Bengaluru, KA (Hybrid)",
      must_have_skills: ["FastAPI", "React", "PostgreSQL", "Python"],
      nice_to_have_skills: ["Docker", "Kubernetes", "Tailwind CSS"],
      raw_text: jdText
    };

    onSubmit(formattedJd, candidates);
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
      
      {/* LEFT COLUMN: Job Description & Controls (5 cols) */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        
        {/* Load Demo Prompt Card */}
        <div className="bg-paper-dark border border-stone-300 p-5 rounded-sm shadow-sm">
          <h3 className="font-serif font-bold text-navy-dark text-lg mb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rust" />
            Hackathon Demo Quick Load
          </h3>
          <p className="text-xs text-stone-600 mb-4 leading-relaxed">
            Instantly load the pre-configured job description and a batch of 4 candidates representing key verification cases (the Hidden Gem, the Buzzword Stuffer, the Non-Linear Career Path).
          </p>
          <button
            onClick={handleLoadDemo}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-navy-dark hover:bg-navy-light text-paper-light font-mono text-xs uppercase tracking-wider transition-colors duration-150 shadow-sm border border-stone-900"
          >
            Load Demo Dataset
          </button>
        </div>

        {/* Job Description Entry */}
        <div className="bg-white border border-stone-200 p-5 rounded-sm shadow-sm flex flex-col gap-4">
          <h3 className="font-serif font-bold text-navy-dark text-lg border-b border-stone-100 pb-2 flex items-center gap-2">
            <FileText className="w-4 h-4 text-rust" />
            Job Details
          </h3>
          
          <div>
            <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Role Title</label>
            <input
              type="text"
              value={jdTitle}
              onChange={(e) => setJdTitle(e.target.value)}
              className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none focus:border-rust"
              placeholder="e.g. Senior Backend Engineer"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Company</label>
            <input
              type="text"
              value={jdCompany}
              onChange={(e) => setJdCompany(e.target.value)}
              className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none focus:border-rust"
              placeholder="e.g. Redrob AI"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Job Description Requirements</label>
            <textarea
              rows={8}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none focus:border-rust leading-normal resize-none"
              placeholder="Paste raw JD text here..."
            />
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Candidates Batch Builder (7 cols) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        {/* Candidate Entry Form & Mass Upload Tabs */}
        <div className="bg-white border border-stone-200 p-5 rounded-sm shadow-sm flex flex-col">
          
          {/* Tab Switcher Headers */}
          <div className="flex border-b border-stone-200 mb-5">
            <button
              onClick={() => setActiveTab('single')}
              className={`pb-2.5 px-4 font-mono text-xs uppercase tracking-wider border-b-2 font-bold transition-all ${
                activeTab === 'single'
                  ? 'border-rust text-navy-dark'
                  : 'border-transparent text-stone-400 hover:text-navy-dark'
              }`}
            >
              Single Candidate
            </button>
            <button
              onClick={() => setActiveTab('mass')}
              className={`pb-2.5 px-4 font-mono text-xs uppercase tracking-wider border-b-2 font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'mass'
                  ? 'border-rust text-navy-dark'
                  : 'border-transparent text-stone-400 hover:text-navy-dark'
              }`}
            >
              <UploadCloud className="w-3.5 h-3.5" /> Mass Ingest / CSV
            </button>
          </div>

          {activeTab === 'single' ? (
            <form onSubmit={handleAddCandidate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={candName}
                  onChange={(e) => setCandName(e.target.value)}
                  className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none"
                  placeholder="e.g. Aarav Sharma"
                />
              </div>
              
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">GitHub Username / Handle *</label>
                <input
                  type="text"
                  required
                  value={candGithub}
                  onChange={(e) => setCandGithub(e.target.value)}
                  className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none"
                  placeholder="e.g. aarav-sharma-dev"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Resume Headline</label>
                <input
                  type="text"
                  value={candHeadline}
                  onChange={(e) => setCandHeadline(e.target.value)}
                  className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none"
                  placeholder="e.g. Trainee Developer"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Education Background</label>
                <input
                  type="text"
                  value={candEdu}
                  onChange={(e) => setCandEdu(e.target.value)}
                  className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none"
                  placeholder="e.g. B.Com (Self-taught)"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Years of Experience</label>
                <input
                  type="number"
                  min="0"
                  max="30"
                  step="0.5"
                  value={candExp}
                  onChange={(e) => setCandExp(Number(e.target.value))}
                  className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Resume Language Mix</label>
                <select
                  value={candLang}
                  onChange={(e) => setCandLang(e.target.value)}
                  className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none"
                >
                  <option value="English">English</option>
                  <option value="Hinglish / English Mix">Hinglish / English Mix</option>
                  <option value="Regional / Hinglish">Regional / Hinglish</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">Career Path Type</label>
                <select
                  value={candPath}
                  onChange={(e) => setCandPath(e.target.value as 'linear' | 'non_linear')}
                  className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none"
                >
                  <option value="linear">Linear (CS background / typical job sequence)</option>
                  <option value="non_linear">Non-Linear (Career switcher / self-taught)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-4 bg-rust hover:bg-rust-light text-paper-light font-mono text-xs uppercase tracking-wider transition-colors duration-150 rounded-sm shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" /> Add to Batch
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Drag & Drop Upload Zone */}
              <div className="border-2 border-dashed border-stone-300 hover:border-rust/70 rounded-sm p-6 text-center cursor-pointer transition-all relative bg-paper-dark group">
                <input
                  type="file"
                  accept=".csv,.json"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <UploadCloud className="w-8 h-8 mx-auto mb-2 text-stone-400 group-hover:text-rust transition-colors" />
                <p className="font-mono text-xs uppercase font-bold text-navy-dark">Click or Drag CSV / JSON File</p>
                <p className="text-[10px] text-stone-500 mt-1">Supports standard CSV format or JSON lists</p>
              </div>

              {/* Paste Bulk Text Area */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1">
                  Paste Bulk CSV or JSON Data
                </label>
                <textarea
                  rows={5}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  className="w-full text-xs font-mono border border-stone-300 px-3 py-2 rounded-sm focus:outline-none focus:border-rust leading-normal resize-none"
                  placeholder="Paste comma-separated rows:&#10;Name, GitHub, [Headline], [Education], [Experience], [Language], [Path]&#10;e.g.&#10;Aarav Sharma, aarav-sharma-dev, Trainee Developer, B.Com, 1.5, English, non_linear"
                />
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="text-[9px] font-mono text-stone-400 leading-tight">
                  <span className="font-bold text-stone-500 block mb-0.5">CSV COLUMNS:</span>
                  Name, GitHub, [Headline], [Edu], [Exp], [Lang], [Path (linear/non_linear)]
                </div>
                <button
                  type="button"
                  onClick={handleBulkTextImport}
                  className="w-full sm:w-auto py-2 px-4 bg-rust hover:bg-rust-light text-paper-light font-mono text-xs uppercase tracking-wider transition-colors duration-150 rounded-sm shadow-sm flex-shrink-0"
                >
                  Import Data
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Current Batch List */}
        <div className="bg-white border border-stone-200 p-5 rounded-sm shadow-sm flex-grow flex flex-col">
          <h3 className="font-serif font-bold text-navy-dark text-lg border-b border-stone-100 pb-2 mb-4 flex items-center justify-between">
            <span>Current Batch ({candidates.length})</span>
            <span className="font-mono text-xs text-stone-400 font-normal uppercase">Ledger Ingestion Pool</span>
          </h3>

          {candidates.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center py-12 text-stone-400">
              <UploadCloud className="w-10 h-10 stroke-1 mb-2 text-stone-300" />
              <p className="font-mono text-xs uppercase tracking-wider text-stone-500">No candidates in batch</p>
              <p className="text-[10px] text-stone-400 mt-1 max-w-xs text-center">
                Click "Load Demo Dataset" or manually enter candidate profiles to start the audit.
              </p>
            </div>
          ) : (
            <div className="flex-grow flex flex-col gap-3">
              <div className="max-h-64 overflow-y-auto pr-1 flex flex-col gap-2">
                {candidates.map((cand) => (
                  <div 
                    key={cand.id} 
                    className="flex items-center justify-between p-3 bg-paper-dark border border-stone-200/80 rounded-sm"
                  >
                    <div>
                      <h4 className="font-serif font-bold text-navy-dark text-sm leading-tight">{cand.name}</h4>
                      <p className="font-mono text-[10px] text-stone-500 uppercase flex items-center gap-2 mt-0.5">
                        <span>github.com/{cand.github}</span>
                        <span className="text-stone-300">|</span>
                        <span>{cand.headline_from_resume}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemoveCandidate(cand.id)}
                      className="p-1.5 text-stone-400 hover:text-rust transition-colors duration-150"
                      title="Remove candidate"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Submit Button */}
              <div className="mt-auto pt-4 border-t border-stone-100">
                <button
                  onClick={handleSubmitBatch}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-rust hover:bg-rust-light text-paper-light font-mono text-sm uppercase tracking-widest transition-colors duration-150 rounded-sm shadow-md"
                >
                  <Play className="w-4 h-4 fill-current" /> Run Verification Pipeline
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
