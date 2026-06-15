import { useState } from "react";
import axios from "axios";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,400;0,500;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #111118;
    --surface2: #1a1a26;
    --border: rgba(255,255,255,0.07);
    --accent: #7c6af7;
    --accent2: #f06c9b;
    --text: #e8e8f0;
    --muted: #6b6b85;
    --glow: rgba(124,106,247,0.25);
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Mono', monospace;
    min-height: 100vh;
    overflow-x: hidden;
  }

  .app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 20px 80px;
    position: relative;
  }

  .bg-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(120px);
    pointer-events: none;
    z-index: 0;
  }
  .bg-orb-1 {
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(124,106,247,0.12), transparent 70%);
    top: -200px; left: -200px;
  }
  .bg-orb-2 {
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(240,108,155,0.09), transparent 70%);
    bottom: -100px; right: -150px;
  }

  .card {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 680px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 48px;
    box-shadow: 0 0 80px rgba(0,0,0,0.6), 0 0 0 1px var(--border);
    animation: fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .header {
    margin-bottom: 44px;
  }

  .eyebrow {
    font-size: 11px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 12px;
    font-family: 'DM Mono', monospace;
    font-weight: 500;
  }

  .title {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 2.6rem;
    line-height: 1.05;
    letter-spacing: -0.03em;
    background: linear-gradient(135deg, #e8e8f0 30%, var(--accent) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .subtitle {
    margin-top: 10px;
    font-size: 13px;
    color: var(--muted);
    line-height: 1.6;
  }

  .divider {
    height: 1px;
    background: linear-gradient(to right, transparent, var(--border), transparent);
    margin: 36px 0;
  }

  .form-grid {
    display: grid;
    gap: 20px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    animation: fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) both;
  }
  .field:nth-child(1) { animation-delay: 0.08s; }
  .field:nth-child(2) { animation-delay: 0.13s; }
  .field:nth-child(3) { animation-delay: 0.18s; }
  .field:nth-child(4) { animation-delay: 0.23s; }

  .label {
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    font-weight: 500;
  }

  .input, .select {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: 14px;
    padding: 13px 16px;
    width: 100%;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    appearance: none;
    -webkit-appearance: none;
  }

  .input::placeholder { color: var(--muted); }

  .input:focus, .select:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--glow);
  }

  .select-wrap {
    position: relative;
  }
  .select-wrap::after {
    content: '▾';
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
    pointer-events: none;
    font-size: 12px;
  }
  .select option {
    background: #1a1a26;
  }

  .bottom-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 8px;
    flex-wrap: wrap;
  }

  .toggle-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    user-select: none;
  }

  .toggle-track {
    position: relative;
    width: 42px;
    height: 24px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 100px;
    transition: background 0.2s, border-color 0.2s;
    flex-shrink: 0;
  }
  .toggle-track.on {
    background: var(--accent);
    border-color: var(--accent);
  }
  .toggle-thumb {
    position: absolute;
    top: 3px; left: 3px;
    width: 16px; height: 16px;
    background: #fff;
    border-radius: 50%;
    transition: transform 0.2s cubic-bezier(0.34,1.56,0.64,1);
    box-shadow: 0 1px 4px rgba(0,0,0,0.4);
  }
  .toggle-track.on .toggle-thumb {
    transform: translateX(18px);
  }
  .toggle-label {
    font-size: 13px;
    color: var(--text);
  }

  .btn {
    position: relative;
    overflow: hidden;
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: 10px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 14px;
    letter-spacing: 0.04em;
    padding: 13px 28px;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
    box-shadow: 0 0 30px rgba(124,106,247,0.4);
    flex-shrink: 0;
  }
  .btn:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 0 44px rgba(124,106,247,0.55);
  }
  .btn:active:not(:disabled) {
    transform: translateY(0);
  }
  .btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .btn-shimmer {
    position: absolute;
    top: 0; left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    animation: shimmer 1.4s infinite;
  }
  @keyframes shimmer {
    to { left: 200%; }
  }

  .output {
    margin-top: 36px;
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    animation: fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both;
  }

  .output-header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 18px;
    background: var(--surface2);
    border-bottom: 1px solid var(--border);
  }

  .dot {
    width: 8px; height: 8px;
    border-radius: 50%;
  }
  .dot-green { background: #3bdb82; }
  .dot-yellow { background: #f5c842; }
  .dot-red { background: #f06c9b; }

  .output-tag {
    margin-left: auto;
    font-size: 10px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--accent);
  }

  .output-body {
    padding: 24px;
    font-size: 14px;
    line-height: 1.8;
    color: var(--text);
    white-space: pre-wrap;
    min-height: 80px;
  }

  .skeleton {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 24px;
  }
  .skel-line {
    height: 12px;
    border-radius: 6px;
    background: linear-gradient(90deg, var(--surface2) 25%, var(--surface) 50%, var(--surface2) 75%);
    background-size: 200% 100%;
    animation: skel 1.4s infinite;
  }
  @keyframes skel {
    from { background-position: 200% 0; }
    to   { background-position: -200% 0; }
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 32px 24px;
    color: var(--muted);
    font-size: 13px;
    text-align: center;
  }
  .empty-icon {
    font-size: 28px;
    opacity: 0.4;
  }
`;

export default function App() {
  const [formData, setFormData] = useState({
    Topic: "",
    Audience: "Beginner",
    Purpose: "Exam Preparation",
    Length: "Short",
    Examples: true,
  });
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const generateExplanation = async () => {
    try {
      setLoading(true);
      setResponse("");
      const res = await axios.post("http://localhost:8000/agent", formData);
      setResponse(res.data.message);
    } catch {
      setResponse("Failed to generate explanation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const showOutput = loading || response;

  return (
    <>
      <style>{style}</style>
      <div className="app-shell">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />

        <div className="card">
          <div className="header">
            <div className="eyebrow">// AI-powered learning</div>
            <h1 className="title">Concept<br />Explainer</h1>
            <p className="subtitle">
              Turn any topic into a clear, tailored explanation in seconds.
            </p>
          </div>

          <div className="divider" />

          <div className="form-grid">
            <div className="field">
              <label className="label">Topic</label>
              <input
                className="input"
                type="text"
                name="Topic"
                value={formData.Topic}
                onChange={handleChange}
                placeholder="e.g. Gradient Descent, Recursion, Black Holes…"
              />
            </div>

            <div className="field">
              <label className="label">Audience</label>
              <div className="select-wrap">
                <select className="select" name="Audience" value={formData.Audience} onChange={handleChange}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Expert</option>
                  <option>5-Year-Old</option>
                  <option>Interview Candidate</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label className="label">Purpose</label>
              <div className="select-wrap">
                <select className="select" name="Purpose" value={formData.Purpose} onChange={handleChange}>
                  <option>Exam Preparation</option>
                  <option>Interview Preparation</option>
                  <option>Quick Revision</option>
                  <option>Deep Understanding</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label className="label">Response Length</label>
              <div className="select-wrap">
                <select className="select" name="Length" value={formData.Length} onChange={handleChange}>
                  <option>Short</option>
                  <option>Medium</option>
                  <option>Detailed</option>
                </select>
              </div>
            </div>
          </div>

          <div className="divider" />

          <div className="bottom-row">
            <label className="toggle-wrap" onClick={() => setFormData(f => ({ ...f, Examples: !f.Examples }))}>
              <div className={`toggle-track ${formData.Examples ? "on" : ""}`}>
                <div className="toggle-thumb" />
              </div>
              <span className="toggle-label">Include Examples</span>
            </label>

            <button className="btn" onClick={generateExplanation} disabled={loading || !formData.Topic.trim()}>
              {loading && <span className="btn-shimmer" />}
              {loading ? "Generating…" : "Generate →"}
            </button>
          </div>

          {showOutput && (
            <div className="output">
              <div className="output-header">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
                <span className="output-tag">output</span>
              </div>

              {loading ? (
                <div className="skeleton">
                  {[80, 100, 60, 90, 45].map((w, i) => (
                    <div key={i} className="skel-line" style={{ width: `${w}%`, animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
              ) : (
                <div className="output-body">{response}</div>
              )}
            </div>
          )}

          {!showOutput && (
            <div className="output" style={{ marginTop: 36 }}>
              <div className="output-header">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
                <span className="output-tag">output</span>
              </div>
              <div className="empty-state">
                <span className="empty-icon">⟡</span>
                Your explanation will appear here
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}