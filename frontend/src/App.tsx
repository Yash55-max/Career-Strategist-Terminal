import { useState } from 'react';

type Gap = {
  id: string;
  category: 'keyword' | 'framework' | 'soft-skill';
  name: string;
  severity: 'high' | 'medium';
  action: string;
};

export default function App() {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasResults, setHasResults] = useState(false);

  // Mocked state
  const [gaps, setGaps] = useState<Gap[]>([]);
  const [interviewTrends, setInterviewTrends] = useState<string[]>([]);
  const [talkingPoints, setTalkingPoints] = useState<string[]>([]);

  const handleAnalyze = async () => {
    if (!resume || !jobDescription) return;
    
    setIsAnalyzing(true);
    setHasResults(false);

    try {
      const response = await fetch('http://localhost:8000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume, jobDescription })
      });
      
      if (!response.ok) throw new Error('API Error');
      
      const data = await response.json();
      setGaps(data.gaps);
      setInterviewTrends(data.interviewTrends);
      setTalkingPoints(data.talkingPoints);
      
    } catch (error) {
      console.error(error);
      setInterviewTrends(["> [ERROR] Agent communication failed. Is the backend running?"]);
    } finally {
      setIsAnalyzing(false);
      setHasResults(true);
    }
  };

  return (
    <div className="container">
      {/* Sidebar / Inputs */}
      <aside className="panel">
        <h2 className="panel-header mono"><span className="status-indicator"></span>Mission Control</h2>
        
        <div>
          <label className="text-slate mono" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.5rem' }}>
            [1] TARGET JOB DESCRIPTION
          </label>
          <textarea 
            rows={8} 
            placeholder="Paste Job Description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>

        <div>
          <label className="text-slate mono" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.5rem' }}>
            [2] CANDIDATE RESUME
          </label>
          <textarea 
            rows={8} 
            placeholder="Paste Resume content here..."
            value={resume}
            onChange={(e) => setResume(e.target.value)}
          />
        </div>

        <button 
          onClick={handleAnalyze} 
          disabled={!resume || !jobDescription || isAnalyzing}
          style={{ marginTop: 'auto' }}
        >
          {isAnalyzing ? 'Initializing Agents...' : 'Run Gap Engine'}
        </button>
      </aside>

      {/* Main Dashboard Area */}
      <main className="panel" style={{ backgroundColor: 'transparent', border: 'none', padding: 0 }}>
        <h2 className="panel-header mono" style={{ borderBottom: 'none', marginBottom: 0 }}>
          <span className={`status-indicator ${isAnalyzing ? 'processing' : ''}`}></span>
          {isAnalyzing ? 'AWAITING TELEMETRY...' : 'STRATEGY ROADMAP'}
        </h2>

        {!hasResults && !isAnalyzing && (
          <div className="terminal-block" style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
            &gt; WAITING FOR INPUT DATA...
          </div>
        )}

        {isAnalyzing && (
          <div className="terminal-block" style={{ flexGrow: 1 }}>
            <p>&gt; [AGENT A] Parsing Resume entities...</p>
            <p>&gt; [AGENT A] Extracted 42 skills, 3 roles.</p>
            <p>&gt; [AGENT B] Fetching company context via Antigravity Web Browsing...</p>
            <p>&gt; [AGENT C] Running semantic comparison...</p>
          </div>
        )}

        {hasResults && !isAnalyzing && (
          <div className="dashboard-grid">
            {/* Gaps Panel */}
            <div className="panel">
              <h3 className="panel-header mono">Gap Analysis</h3>
              <div>
                {gaps.map((gap) => (
                  <div key={gap.id} className="gap-item">
                    <div>
                      <div className="label text-green">{gap.name}</div>
                      <div className="text-slate" style={{ fontSize: '0.8rem' }}>{gap.category}</div>
                    </div>
                    <div className={`severity ${gap.severity}`}>{gap.severity}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Context Panel */}
            <div className="panel">
              <h3 className="panel-header mono">Live Context (Web Research)</h3>
              <div className="terminal-block" style={{ flexGrow: 1 }}>
                {interviewTrends.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>

            {/* Actionable Strategy Panel */}
            <div className="panel" style={{ gridColumn: '1 / -1' }}>
              <h3 className="panel-header mono">Must-Say Talking Points</h3>
              <ul style={{ listStyleType: 'square', paddingLeft: '1.5rem', color: 'var(--text-primary)' }}>
                {talkingPoints.map((point, i) => (
                  <li key={i} style={{ marginBottom: '0.75rem' }}>
                    {point}
                  </li>
                ))}
              </ul>
              
              <h3 className="panel-header mono" style={{ marginTop: '1rem' }}>Project Roadmap</h3>
              <div className="terminal-block">
                {gaps.map((gap, i) => (
                  <div key={gap.id} style={{ marginBottom: '0.5rem' }}>
                    <strong>Task 0{i + 1}:</strong> {gap.action}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
