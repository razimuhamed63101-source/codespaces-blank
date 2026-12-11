import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useContent } from '../content/store';

export default function Contact() {
  const c = useContent().contact;
  const [params] = useSearchParams();
  const f = c.form;
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    stage: f.stageOptions[0] || '',
    category: params.get('category') || params.get('service') || params.get('type') || '',
    brief: '',
  });
  const [error, setError] = useState('');
  const [compiled, setCompiled] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.brief.trim()) {
      setError(f.errorText);
      return;
    }
    setError('');
    setCompiled(
      [
        c.enquiryHeading || 'PROJECT ENQUIRY',
        `Name: ${form.name}${form.company ? ` (${form.company})` : ''}`,
        `Email: ${form.email}`,
        `Current Stage: ${form.stage}`,
        ...(form.category ? [`Regarding: ${form.category}`] : []),
        `Project Brief: ${form.brief}`,
      ].join('\n')
    );
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiled);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHeader label={c.page.label} title={c.page.title} intro={c.page.intro} />

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <h2>{c.nextTitle}</h2>
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {c.expectations.map((item, idx) => (
                <div key={idx} className="sketch-card">
                  <span className="eyebrow">{String(idx + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sketch-card">
            {!compiled ? (
              <form className="form-stack" onSubmit={handleSubmit} noValidate>
                <div>
                  <label className="form-label" htmlFor="c-name">{f.nameLabel}</label>
                  <input
                    id="c-name"
                    className="sketch-input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={f.namePlaceholder}
                    required
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="c-email">{f.emailLabel}</label>
                  <input
                    id="c-email"
                    type="email"
                    className="sketch-input"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={f.emailPlaceholder}
                    required
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="c-company">{f.companyLabel}</label>
                  <input
                    id="c-company"
                    className="sketch-input"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder={f.companyPlaceholder}
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="c-stage">{f.stageLabel}</label>
                  <select
                    id="c-stage"
                    className="sketch-select"
                    value={form.stage}
                    onChange={(e) => setForm({ ...form, stage: e.target.value })}
                  >
                    {f.stageOptions.map((o, i) => <option key={i}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label" htmlFor="c-brief">{f.briefLabel}</label>
                  <textarea
                    id="c-brief"
                    rows={4}
                    className="sketch-textarea"
                    value={form.brief}
                    onChange={(e) => setForm({ ...form, brief: e.target.value })}
                    placeholder={f.briefPlaceholder}
                    required
                  />
                </div>
                {error && <p style={{ color: 'var(--accent)', fontWeight: 600 }}>{error}</p>}
                <button type="submit" className="btn btn--primary">{f.submitLabel}</button>
              </form>
            ) : (
              <div className="form-stack">
                <span className="eyebrow">{f.readyEyebrow}</span>
                <h3>{f.readyTitle}</h3>
                <p>{f.readyText}</p>
                <pre style={{ padding: '1rem', background: 'var(--bg-tint)', borderRadius: '10px', overflowX: 'auto', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                  {compiled}
                </pre>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn--primary" onClick={handleCopy}>
                    {copied ? f.copiedLabel : f.copyLabel}
                  </button>
                  <button type="button" className="btn btn--outline" onClick={() => setCompiled('')}>
                    {f.editLabel}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
