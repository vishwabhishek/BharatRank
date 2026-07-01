import { useState, useMemo, useEffect } from 'react';
import { 
  X, 
  ChevronRight, 
  Award, 
  Sparkles, 
  Filter, 
  ArrowUpDown, 
  BookOpen, 
  Briefcase, 
  MapPin, 
  AlertTriangle, 
  Printer, 
  CheckCircle,
  Undo2
} from 'lucide-react';
import type { Candidate, JobDescription } from './types';
import { ScoreRing } from './components/ScoreRing';
import { EvidenceRow } from './components/EvidenceRow';
import { PipelineProgress } from './components/PipelineProgress';
import { InputForm } from './components/InputForm';
import { AtsResume } from './components/AtsResume';

// Custom inline SVG GitHub Icon to prevent lucide-react export issues
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" {...props}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

function App() {
  const [step, setStep] = useState<'input' | 'processing' | 'results'>('input');
  const [jobDescription, setJobDescription] = useState<JobDescription | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [activeAtsResume, setActiveAtsResume] = useState<Candidate | null>(null);
  
  // Controls for filtering & sorting in results view
  const [sortOption, setSortOption] = useState<'rank' | 'baseline'>('rank');
  const [filterPath, setFilterPath] = useState<'all' | 'linear' | 'non_linear'>('all');

  // Load database on mount
  useEffect(() => {
    fetch('/api/candidates')
      .then(res => {
        if (!res.ok) throw new Error('API server returned status: ' + res.status);
        return res.json();
      })
      .then(data => {
        if (data && Array.isArray(data.candidates) && data.candidates.length > 0) {
          setCandidates(data.candidates);
          if (data.job_description && data.job_description.raw_text) {
            setJobDescription(data.job_description);
          }
          console.log('[BharatRank] Data loaded from API backend database.');
        }
      })
      .catch(err => {
        console.warn('[BharatRank] API server not online. App is running in local browser fallback mode.', err.message);
      });
  }, []);

  const handleStartPipeline = (jd: JobDescription, initialCandidates: Candidate[]) => {
    setJobDescription(jd);
    setCandidates(initialCandidates);
    setStep('processing');

    // Initialize pipeline state on the server in a single atomic request
    fetch('/api/pipeline/initialize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        job_description: {
          title: jd.title,
          company: jd.company,
          raw_text: jd.raw_text
        },
        candidates: initialCandidates
      })
    }).catch(err => console.error('Failed to initialize pipeline on server', err));
  };

  const handlePipelineComplete = () => {
    setStep('results');
  };

  const handleReset = () => {
    setStep('input');
    setSelectedCandidate(null);
    setFilterPath('all');
    setSortOption('rank');
  };

  // Filter & Sort Candidates
  const processedCandidates = useMemo(() => {
    let list = [...candidates];
    
    // Filter
    if (filterPath !== 'all') {
      list = list.filter(c => c.career_path === filterPath);
    }
    
    // Sort
    if (sortOption === 'rank') {
      list.sort((a, b) => b.rank_score - a.rank_score);
    } else {
      list.sort((a, b) => b.keyword_match_score_baseline - a.keyword_match_score_baseline);
    }
    
    return list;
  }, [candidates, filterPath, sortOption]);

  return (
    <div className="flex-grow flex flex-col font-sans">
      
      {/* Header Ledger Band */}
      <header className="bg-navy-dark text-paper-light border-b border-stone-800 shadow-md py-4 px-6 md:px-12 relative overflow-hidden">
        {/* Decorative punch holes styling (receipt-like) */}
        <div className="absolute top-0 left-0 right-0 flex justify-around opacity-15 pointer-events-none">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-3 h-3 bg-paper-light rounded-full -mt-1.5"></div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-rust text-paper-light px-2 py-0.5 text-[10px] tracking-widest font-mono uppercase font-bold rounded-sm">
                TRK 1: DATA & AI
              </span>
              <span className="text-[10px] text-stone-400 font-mono tracking-wider">
                LEDGER ID: BR-8258
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-serif font-black tracking-wide text-white mt-1">
              BHARAT<span className="text-rust">RANK</span>
            </h1>
            <p className="text-xs text-stone-400 font-mono uppercase mt-0.5 tracking-wider">
              Evidence-based candidate audit receipt ledger
            </p>
          </div>
          
          {step !== 'input' && (
            <button
              onClick={handleReset}
              id="btn-restart"
              className="self-start sm:self-center flex items-center gap-1.5 py-1.5 px-3 border border-stone-700 hover:border-rust hover:text-rust text-stone-300 font-mono text-xs uppercase tracking-wider transition-all duration-150 rounded-sm"
            >
              <Undo2 className="w-3.5 h-3.5" /> Start New Session
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 md:px-8 py-8 flex flex-col justify-start">
        
        {step === 'input' && (
          <div>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-3xl md:text-4xl font-serif text-navy-dark tracking-tight leading-tight">
                Rank candidates on demonstrated evidence, not keyword stuffing.
              </h2>
              <p className="text-stone-600 text-sm md:text-base mt-3 leading-relaxed">
                BharatRank parses resumes, scrapes linked GitHub accounts, and executes 3 scoped LLM audit checks to verify production commits. <strong className="text-rust font-semibold">Every rank score comes with a receipt.</strong>
              </p>
            </div>
            <InputForm onSubmit={handleStartPipeline} />
          </div>
        )}

        {step === 'processing' && (
          <PipelineProgress 
            candidates={candidates} 
            onComplete={(updatedCandidates) => {
              setCandidates(updatedCandidates);
              handlePipelineComplete();
            }} 
          />
        )}

        {step === 'results' && jobDescription && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT SIDE: JD & Control Panel (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Job Description Card */}
              <section className="bg-white border border-stone-200 p-5 rounded-sm shadow-sm relative" aria-labelledby="jd-section-title">
                <div className="absolute top-0 right-0 bg-stone-100 text-stone-600 px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider border-b border-l border-stone-200">
                  Target Profile
                </div>
                <h3 id="jd-section-title" className="font-serif font-bold text-navy-dark text-lg border-b border-stone-100 pb-2 mb-3">
                  {jobDescription.title}
                </h3>
                <p className="font-mono text-xs text-stone-500 uppercase mb-4 tracking-wide">
                  {jobDescription.company}
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1.5 font-bold">Must-Have verified skills</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {jobDescription.must_have_skills.map((skill, i) => (
                        <span key={i} className="text-xs bg-stone-100 text-navy-dark border border-stone-300/80 px-2 py-0.5 rounded-sm font-mono">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1.5 font-bold">Nice-to-have skills</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {jobDescription.nice_to_have_skills.map((skill, i) => (
                        <span key={i} className="text-xs bg-stone-50/50 text-stone-600 border border-stone-200/80 px-2 py-0.5 rounded-sm font-mono">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100">
                    <h4 className="text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-1 font-bold">Raw JD Requirement</h4>
                    <p className="text-xs text-stone-600 leading-relaxed max-h-40 overflow-y-auto whitespace-pre-wrap font-sans">
                      {jobDescription.raw_text}
                    </p>
                  </div>
                </div>
              </section>

              {/* Contrast Demo Walkthrough Card */}
              <div className="bg-paper-dark border border-stone-300 p-5 rounded-sm shadow-sm">
                <h3 className="font-serif font-bold text-navy-dark text-base mb-2 flex items-center gap-2">
                  <Award className="w-4 h-4 text-rust" />
                  How to Demo This Screen
                </h3>
                <div className="text-xs text-stone-700 space-y-3 leading-relaxed">
                  <p>
                    Recruiters usually run keyword ATS and miss the best talent. Note the contrast below:
                  </p>
                  <ol className="list-decimal pl-4 space-y-2">
                    <li>
                      Toggle <strong className="text-rust">Keyword Match Baseline</strong> below. Notice <strong className="font-semibold">Rohan Varma</strong> (buzzword stuffer) ranks #1 because of keywords, and <strong className="font-semibold">Aarav Sharma</strong> ranks #4.
                    </li>
                    <li>
                      Toggle back to <strong className="text-rust">BharatRank Score</strong>. Aarav rises to #1 because of verified GitHub commits. Rohan drops to #4 as his code is proven boilerplate.
                    </li>
                    <li>
                      Click a candidate row to inspect the individual <strong className="font-semibold">Evidence Receipt</strong>.
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Ranked Ledger List (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              
              {/* Filter and Sorting Toolbar */}
              <div className="bg-white border border-stone-200 px-4 py-3 rounded-sm shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                
                {/* Filter Career Path */}
                <div className="flex items-center gap-2">
                  <Filter className="w-3.5 h-3.5 text-stone-400" />
                  <span className="text-xs font-mono uppercase text-stone-500">Path:</span>
                  <div className="flex bg-stone-100 p-0.5 rounded-sm border border-stone-200">
                    {(['all', 'linear', 'non_linear'] as const).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setFilterPath(opt)}
                        className={`text-[10px] font-mono uppercase px-2.5 py-1 transition-all rounded-sm ${
                          filterPath === opt 
                            ? 'bg-white text-navy-dark font-bold shadow-sm' 
                            : 'text-stone-500 hover:text-navy-dark'
                        }`}
                      >
                        {opt === 'all' ? 'All' : opt === 'linear' ? 'Linear' : 'Non-Linear'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort Option (The Core Demo Pivot) */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center gap-1.5">
                    <ArrowUpDown className="w-3.5 h-3.5 text-rust" />
                    <span className="text-xs font-mono uppercase text-stone-500">Sort By:</span>
                  </div>
                  <div className="flex bg-stone-100 p-0.5 rounded-sm border border-stone-200">
                    <button
                      onClick={() => setSortOption('rank')}
                      className={`text-[10px] font-mono uppercase px-3 py-1 transition-all rounded-sm flex items-center gap-1 ${
                        sortOption === 'rank' 
                          ? 'bg-rust text-paper-light font-bold shadow-sm' 
                          : 'text-stone-500 hover:text-navy-dark'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" /> BharatRank Score
                    </button>
                    <button
                      onClick={() => setSortOption('baseline')}
                      className={`text-[10px] font-mono uppercase px-3 py-1 transition-all rounded-sm ${
                        sortOption === 'baseline' 
                          ? 'bg-stone-500 text-white font-bold shadow-sm' 
                          : 'text-stone-500 hover:text-navy-dark'
                      }`}
                    >
                      Keyword Match Baseline
                    </button>
                  </div>
                </div>
              </div>

              {/* Candidate Ranked Table / Cards */}
              <div className="space-y-4">
                {processedCandidates.length === 0 ? (
                  <div className="bg-white border border-stone-200 p-12 text-center rounded-sm">
                    <AlertTriangle className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                    <p className="font-mono text-xs uppercase text-stone-500">No candidates match current path filter</p>
                  </div>
                ) : (
                  processedCandidates.map((cand, idx) => {
                    return (
                      <article 
                        key={cand.id}
                        className={`bg-white border transition-all duration-150 p-5 rounded-sm hover:border-rust group relative cursor-pointer ${
                          selectedCandidate?.id === cand.id 
                            ? 'border-rust ring-1 ring-rust/20' 
                            : 'border-stone-200/80 shadow-sm'
                        }`}
                        onClick={() => setSelectedCandidate(cand)}
                        id={`candidate-${cand.id}`}
                      >
                        {/* Side badge showing path classification */}
                        <div className="absolute top-0 right-4 transform -translate-y-1/2 flex items-center gap-2">
                          <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-sm border shadow-sm ${
                            cand.career_path === 'non_linear' 
                              ? 'bg-amber-50 text-amber-800 border-amber-200' 
                              : 'bg-stone-50 text-stone-600 border-stone-200'
                          }`}>
                            {cand.career_path === 'non_linear' ? 'Non-Linear Path + Bonus' : 'Linear Path'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                          
                          {/* Rank Marker & Profile (8 cols) */}
                          <div className="md:col-span-8 flex items-start gap-4">
                            <span className="font-serif font-black text-2xl text-stone-300 select-none w-10 text-center self-center">
                              #{String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="space-y-1">
                              <h4 className="font-serif font-bold text-navy-dark text-lg group-hover:text-rust transition-colors flex items-center gap-2">
                                {cand.name}
                                {cand.resume_language.includes('Mix') || cand.resume_language.includes('Regional') ? (
                                  <span className="text-[9px] bg-stone-100 text-stone-500 border border-stone-200 px-1 py-0.2 rounded-sm font-mono normal-case font-normal">
                                    LANG: HINGLISH
                                  </span>
                                ) : null}
                              </h4>
                              <p className="text-xs text-stone-500 font-mono tracking-tight uppercase">
                                {cand.headline_from_resume}
                              </p>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500">
                                <span className="flex items-center gap-1 font-mono">
                                  <MapPin className="w-3.5 h-3.5 text-stone-400" /> {cand.location}
                                </span>
                                <span className="font-mono">•</span>
                                <span className="flex items-center gap-1 font-mono">
                                  <Briefcase className="w-3.5 h-3.5 text-stone-400" /> {cand.years_experience} Yrs Exp
                                </span>
                                <span className="font-mono">•</span>
                                <span className="flex items-center gap-1 font-mono">
                                  <BookOpen className="w-3.5 h-3.5 text-stone-400" /> {cand.education.split(',')[0]}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Scores Comparison (4 cols) */}
                          <div className="md:col-span-4 flex items-center justify-around md:justify-end gap-6 pt-3 md:pt-0 border-t md:border-t-0 border-stone-100">
                            
                            {/* Baseline score */}
                            <ScoreRing 
                              score={cand.keyword_match_score_baseline} 
                              type="baseline" 
                              size="sm" 
                              label="Keyword Baseline" 
                            />
                            
                            {/* Verified Rank score */}
                            <ScoreRing 
                              score={cand.rank_score} 
                              type="rank" 
                              size="sm" 
                              label="BharatRank" 
                            />
                            
                            <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-rust group-hover:translate-x-0.5 transition-all hidden md:block" />
                          </div>
                        </div>

                        {/* Citation Text Receipt footer */}
                        <div className="mt-4 pt-3 border-t border-stone-100 flex items-start gap-2 bg-stone-50/50 p-2.5 border border-stone-200/50 rounded-sm">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-rust font-bold bg-rust-muted px-1.5 py-0.5 border border-rust/10 flex-shrink-0 mt-0.5">
                            REASON
                          </span>
                          <p className="text-xs text-stone-600 italic font-sans leading-relaxed">
                            "{cand.rank_reason}"
                          </p>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* DRAWER: Candidate Case File Detail View */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 flex justify-end" id="details-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-candidate-name">
          {/* Overlay Background */}
          <div 
            className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs transition-opacity duration-200"
            onClick={() => setSelectedCandidate(null)}
          ></div>
          
          {/* Drawer Content Panel */}
          <section className="relative w-full max-w-xl md:max-w-2xl bg-[#fcfbf9] h-full shadow-2xl border-l border-stone-300 flex flex-col transition-transform duration-300 overflow-hidden">
            
            {/* Header section (Receipt Tape look) */}
            <div className="bg-navy-dark text-white p-6 relative">
              
              {/* Receipt perforated edge border helper */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-repeat-x pointer-events-none" style={{ borderBottom: '6px dashed #fcfbf9' }}></div>

              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="bg-rust text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                      CASE DOSSIER: VERIFIED
                    </span>
                    <a 
                      href={`https://github.com/${selectedCandidate.github}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-1 text-[10px] text-stone-400 hover:text-white font-mono transition-colors"
                    >
                      <GithubIcon /> github.com/{selectedCandidate.github}
                    </a>
                  </div>
                  <h2 id="drawer-candidate-name" className="text-2xl font-serif font-extrabold text-white">
                    {selectedCandidate.name}
                  </h2>
                  <p className="text-xs text-stone-400 font-mono uppercase mt-0.5">
                    {selectedCandidate.headline_from_resume}
                  </p>
                </div>
                
                <button 
                  onClick={() => setSelectedCandidate(null)}
                  className="p-1 text-stone-400 hover:text-white transition-colors"
                  aria-label="Close details"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Scrollable details ledger */}
            <div className="flex-grow overflow-y-auto p-6 md:p-8 space-y-6">
              
              {/* Recruiter Action Bar: Renders ATS generator */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 font-bold">Recruiter Tools</span>
                <button
                  onClick={() => setActiveAtsResume(selectedCandidate)}
                  className="flex items-center gap-1.5 bg-slate-600 hover:bg-slate-700 text-white font-mono text-xs uppercase tracking-wider py-1.5 px-3 rounded-sm shadow-sm transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> View ATS Resume (2026 Spec)
                </button>
              </div>

              {/* Demographics & Education dossier */}
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-stone-200">
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-0.5">Location</span>
                  <span className="text-sm font-semibold text-navy-dark font-mono">{selectedCandidate.location}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-0.5">Years Experience</span>
                  <span className="text-sm font-semibold text-navy-dark font-mono">{selectedCandidate.years_experience} Years</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-0.5">Education Credentials</span>
                  <span className="text-sm font-semibold text-navy-dark">{selectedCandidate.education}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-0.5">Resume Language Mix</span>
                  <span className="text-sm font-semibold text-navy-dark font-mono uppercase">{selectedCandidate.resume_language}</span>
                </div>
              </div>

              {/* Side-by-side Score Receipt card */}
              <div className="bg-paper-dark border border-stone-300 p-5 rounded-sm relative">
                <div className="absolute top-0 right-0 bg-stone-200 text-stone-700 px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider border-b border-l border-stone-300">
                  Verification Receipt
                </div>
                
                <h3 className="font-serif font-bold text-navy-dark text-base mb-4">
                  Audit Score Breakdown
                </h3>
                
                <div className="flex items-center justify-around">
                  <ScoreRing 
                    score={selectedCandidate.keyword_match_score_baseline} 
                    type="baseline" 
                    size="lg" 
                    label="Keyword Match (Old ATS)" 
                  />
                  
                  <div className="flex flex-col items-center">
                    <ChevronRight className="w-8 h-8 text-rust animate-pulse hidden sm:block" />
                    <span className="text-[10px] text-rust font-mono uppercase tracking-widest font-bold mt-1">
                      Recalibrated
                    </span>
                  </div>

                  <ScoreRing 
                    score={selectedCandidate.rank_score} 
                    type="rank" 
                    size="lg" 
                    label="BharatRank Verified" 
                  />
                </div>

                <div className="mt-6 pt-4 border-t border-stone-300/80">
                  <span className="block text-[9px] uppercase font-mono tracking-widest text-rust font-bold mb-1">
                    Path Integrity Audit Note
                  </span>
                  <p className="text-xs text-stone-700 leading-relaxed italic">
                    "{selectedCandidate.career_note}"
                  </p>
                </div>
              </div>

              {/* EVIDENCE LEDGER LIST SECTION */}
              <div>
                <div className="flex items-center justify-between border-b border-stone-800 pb-2 mb-4">
                  <h3 className="font-serif font-bold text-navy-dark text-lg uppercase tracking-wide">
                    Evidence Ledger
                  </h3>
                  <span className="text-xs font-mono text-stone-400 uppercase">Claims Audited: {selectedCandidate.evidence.length}</span>
                </div>
                
                <div className="divide-y divide-stone-200">
                  {selectedCandidate.evidence.map((ev, index) => (
                    <EvidenceRow key={index} evidence={ev} />
                  ))}
                </div>
              </div>

              {/* Skills Extracted Checklist */}
              <div>
                <h4 className="text-[10px] uppercase font-mono tracking-wider text-stone-500 mb-2 font-bold">Skills Extracted from Resume</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCandidate.extracted_skills.map((skill, idx) => (
                    <span key={idx} className="text-xs bg-stone-100 text-stone-800 border border-stone-200 px-2 py-1 rounded-sm font-mono flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-rust" /> {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Receipt Footer stamp */}
            <div className="bg-stone-100 border-t border-stone-300 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs font-mono uppercase tracking-wider text-stone-500 relative">
              <div className="flex items-center gap-2">
                <Printer className="w-4 h-4 text-stone-400" />
                <span>Audited via Redrob AI India Core</span>
              </div>
              <div className="text-right">
                <span>RECALIBRATED COMPLETED</span>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Full-screen Printable ATS Resume view modal overlay */}
      {activeAtsResume && (
        <AtsResume 
          candidate={activeAtsResume} 
          onClose={() => setActiveAtsResume(null)} 
        />
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-stone-200/80 bg-paper-dark py-6 px-8 text-center text-xs font-mono uppercase text-stone-500 tracking-wider flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 BharatRank. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Verified Contract: candidates.json</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
