import React, { useEffect, useState, useRef } from 'react';
import { Loader2, CheckCircle2, ChevronRight, Terminal } from 'lucide-react';
import type { Candidate } from '../types';

interface PipelineProgressProps {
  candidates: Candidate[];
  onComplete: (updatedCandidates: Candidate[]) => void;
}

interface LogLine {
  text: string;
  timestamp: string;
  type: 'info' | 'success' | 'warn';
}

export const PipelineProgress: React.FC<PipelineProgressProps> = ({ onComplete, candidates }) => {
  const [currentStage, setCurrentStage] = useState(0); // 0: Ingest, 1: Normalize, 2: Verify, 3: Rank, 4: Done
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [jobId, setJobId] = useState<string | null>(null);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const stages = [
    { name: 'Ingest & Fetch', desc: 'Parsing resumes & pulling GitHub repository data' },
    { name: 'Semantic Normalization', desc: 'Resolving skills & titles across languages' },
    { name: 'Evidence Verification', desc: 'Auditing repository commits & fork ratios' },
    { name: 'Rank & Explain', desc: 'Scoring profiles against JD & applying context bonuses' }
  ];

  // Auto-scroll logs to bottom
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Start the background ranking job on the backend when component mounts
  useEffect(() => {
    const candidateIds = candidates.map(c => c.id);
    
    fetch('/api/rank-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ candidate_ids: candidateIds })
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to start pipeline job on server.');
        return res.json();
      })
      .then(data => {
        if (data.job_id) {
          setJobId(data.job_id);
          setLogs([{
            timestamp: new Date().toLocaleTimeString(),
            text: `INITIALIZING BATCH JOB: Job registration successful. Job ID: ${data.job_id}`,
            type: 'success'
          }]);
        }
      })
      .catch(err => {
        console.error('[PipelineProgress] Job start failed:', err);
        setLogs([{
          timestamp: new Date().toLocaleTimeString(),
          text: `JOB INITIATION ERROR: ${err.message}. Running in local demo fallback.`,
          type: 'warn'
        }]);
        // Fallback to demo completing automatically
        setTimeout(() => {
          onComplete(candidates);
        }, 3000);
      });
  }, [candidates]);

  // Status polling loop
  useEffect(() => {
    if (!jobId) return;

    const stageMap: Record<string, number> = {
      'started': 0,
      'ingest': 0,
      'normalize': 1,
      'verify': 2,
      'rank': 3,
      'done': 4,
      'failed': 4
    };

    let intervalId: any;
    let completed = false;

    const pollStatus = () => {
      fetch(`/api/rank-batch/${jobId}/status`)
        .then(res => {
          if (!res.ok) throw new Error('Failed to retrieve status');
          return res.json();
        })
        .then(data => {
          if (completed) return;

          // Update current active stage
          if (data.stage && data.stage in stageMap) {
            setCurrentStage(stageMap[data.stage]);
          }

          // Update logs
          if (data.logs && Array.isArray(data.logs)) {
            setLogs(data.logs);
          }

          // Check if done
          if (data.stage === 'done') {
            completed = true;
            clearInterval(intervalId);
            
            // Fetch final calculated candidate results
            fetch(`/api/rank-batch/${jobId}/results`)
              .then(r => r.json())
              .then(resData => {
                if (resData && Array.isArray(resData.candidates)) {
                  onComplete(resData.candidates);
                } else {
                  onComplete(candidates);
                }
              })
              .catch(() => {
                onComplete(candidates);
              });
          } else if (data.stage === 'failed') {
            completed = true;
            clearInterval(intervalId);
            setLogs(prev => [...prev, {
              timestamp: new Date().toLocaleTimeString(),
              text: `PIPELINE EXCEPTION: ${data.error || 'Unknown error occurred.'}`,
              type: 'warn'
            }]);
            setTimeout(() => {
              onComplete(candidates);
            }, 3000);
          }
        })
        .catch(err => {
          console.warn('[PipelineProgress] Polling error:', err);
        });
    };

    // Run first poll immediately
    pollStatus();
    intervalId = setInterval(pollStatus, 800);

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [jobId, onComplete, candidates]);

  return (
    <div className="max-w-3xl mx-auto my-8 bg-paper-dark border border-stone-300 shadow-md p-6 md:p-8 rounded-sm relative">
      {/* Visual receipt style top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-repeat-x ledger-border" style={{ borderTop: '4px dashed #c2410c' }}></div>

      <div className="mb-6 border-b border-stone-200 pb-4">
        <h2 className="text-xl md:text-2xl font-serif text-navy-dark tracking-wide flex items-center gap-3">
          <Loader2 className="w-5 h-5 text-rust animate-spin" />
          Processing Evidence Ledger
        </h2>
        <p className="text-xs text-stone-500 font-mono mt-1 uppercase">
          Contract: candidates.json | active pipeline execution
        </p>
      </div>

      {/* Stage Tracker */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {stages.map((stage, idx) => {
          const isDone = currentStage > idx;
          const isActive = currentStage === idx;
          return (
            <div 
              key={idx} 
              className={`p-3 border rounded-sm transition-all duration-300 ${
                isDone 
                  ? 'bg-stone-100 border-stone-300 text-stone-600' 
                  : isActive 
                  ? 'bg-white border-rust/80 shadow-sm text-navy-dark ring-1 ring-rust/20' 
                  : 'bg-paper-light border-stone-200 text-stone-400'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-xs uppercase tracking-wider font-bold">
                  Stage 0{idx + 1}
                </span>
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-rust" />
                ) : isActive ? (
                  <Loader2 className="w-3.5 h-3.5 text-rust animate-spin" />
                ) : null}
              </div>
              <h3 className="text-xs md:text-sm font-semibold mb-0.5">{stage.name}</h3>
              <p className="text-[10px] leading-tight text-stone-500">{stage.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Terminal Output */}
      <div className="bg-navy-dark text-stone-300 rounded-sm overflow-hidden border border-navy-light shadow-inner">
        <div className="bg-navy-light px-4 py-2 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-rust" />
            <span className="font-mono text-xs text-stone-400">verification_pipeline.log</span>
          </div>
          <span className="font-mono text-[10px] text-stone-500 uppercase">Interactive Log</span>
        </div>
        
        <div 
          ref={logContainerRef}
          className="p-4 h-64 overflow-y-auto font-mono text-xs leading-relaxed flex flex-col gap-1.5 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-transparent"
        >
          {logs.map((log, index) => {
            let textColor = 'text-stone-300';
            if (log.type === 'success') textColor = 'text-emerald-400';
            if (log.type === 'warn') textColor = 'text-amber-400';
            
            return (
              <div key={index} className="flex items-start gap-2">
                <span className="text-stone-500 flex-shrink-0">[{log.timestamp}]</span>
                <ChevronRight className="w-3 h-3 text-stone-600 mt-1 flex-shrink-0" />
                <span className={`${textColor} break-all`}>{log.text}</span>
              </div>
            );
          })}
          {currentStage < 4 && <div className="animate-pulse w-2 h-4 bg-rust mt-1"></div>}
        </div>
      </div>

      <div className="mt-4 text-center">
        <span className="text-[10px] uppercase font-mono text-stone-400 tracking-wider">
          Audits run directly against live repository diff databases. Output matches candidates.json format.
        </span>
      </div>
    </div>
  );
};
