import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  useContent, getDefaults, saveContent, resetContent, login, logout, getToken,
  isServerAvailable, DEMO, clone, deepMerge,
} from '../content/store';
import { SECTIONS, validate } from './schema';
import { SectionEditor } from './Fields';
import './admin.css';

const PREVIEW = {
  site: '/', home: '/', services: '/services', approach: '/approach', launchPackage: '/approach#package',
  journey: '/journey', industries: '/industries', manufacturing: '/manufacturing', marketing: '/marketing',
  navigator: '/navigator', insights: '/insights', about: '/about', contact: '/contact', privacy: '/privacy', terms: '/terms',
};

function Login({ onDone, expired }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    try { await login(email, password); onDone(); } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <div className="adm-login">
      <form className="adm-login__card" onSubmit={submit}>
        <h1>Content admin</h1>
        <p className="adm-muted">{expired ? 'Your session ended. Log in again — your unsaved edits are kept.' : 'Log in to edit the website.'}</p>
        <div className="adm-field">
          <label className="adm-label" htmlFor="adm-email">Email</label>
          <input id="adm-email" className="adm-input" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="adm-field">
          <label className="adm-label" htmlFor="adm-pass">Password</label>
          <input id="adm-pass" className="adm-input" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p className="adm-error" role="alert">{error}</p>}
        <button type="submit" className="adm-btn adm-btn--primary" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
        <div className="adm-demo">
          <p><strong>Demo account</strong></p>
          <p>Email: <code>{DEMO.email}</code></p>
          <p>Password: <code>{DEMO.password}</code></p>
          <button type="button" className="adm-btn adm-btn--ghost" onClick={() => { setEmail(DEMO.email); setPassword(DEMO.password); }}>
            Fill in demo account
          </button>
        </div>
        <Link to="/" className="adm-back">← Back to website</Link>
      </form>
    </div>
  );
}

export default function Admin() {
  const live = useContent();
  const defaults = useMemo(() => getDefaults(), []);
  const navigate = useNavigate();
  const params = useParams();
  const active = SECTIONS.some((s) => s.key === params['*']) ? params['*'] : 'site';

  const [authed, setAuthed] = useState(() => !!getToken());
  const [expired, setExpired] = useState(false);
  const [draft, setDraft] = useState(() => clone(live));
  const [saved, setSaved] = useState(() => JSON.stringify(live));
  const [status, setStatus] = useState(null); // { kind: 'ok'|'error', text }
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState('');
  const [navOpen, setNavOpen] = useState(false);
  const fileRef = useRef(null);

  const dirty = JSON.stringify(draft) !== saved;

  useEffect(() => { document.title = 'Content admin — ' + (live.site?.name || 'Website'); }, [live.site?.name]);

  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const flash = (kind, text) => { setStatus({ kind, text }); if (kind === 'ok') setTimeout(() => setStatus(null), 3500); };

  const save = async () => {
    const problems = validate(draft);
    if (problems.length) { flash('error', `Fix before saving: ${problems.join(' ')}`); return; }
    setBusy(true);
    try {
      await saveContent(draft);
      setSaved(JSON.stringify(draft));
      flash('ok', isServerAvailable() ? 'Saved. The website is updated.' : 'Saved in this browser. Export a backup to publish it elsewhere.');
    } catch (e) {
      if (/session|log in/i.test(e.message)) { logout(); setExpired(true); setAuthed(false); }
      flash('error', e.message);
    } finally { setBusy(false); }
  };

  useEffect(() => {
    const onKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); if (dirty && !busy) save(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!authed) return <Login expired={expired} onDone={() => { setAuthed(true); setExpired(false); }} />;

  const section = SECTIONS.find((s) => s.key === active);
  const setSection = (v) => setDraft((d) => ({ ...d, [active]: v }));
  const sectionDirty = JSON.stringify(draft[active]) !== JSON.stringify(JSON.parse(saved)[active]);

  const discard = () => { if (window.confirm('Discard all unsaved changes?')) { setDraft(JSON.parse(saved)); flash('ok', 'Unsaved changes discarded.'); } };
  const resetSection = () => {
    if (!window.confirm(`Put “${section.label}” back to the original content? This only changes the draft until you save.`)) return;
    setDraft((d) => ({ ...d, [active]: clone(defaults[active]) }));
  };
  const resetAll = async () => {
    if (!window.confirm('Delete every saved edit and restore the original website content? This cannot be undone.')) return;
    setBusy(true);
    try { await resetContent(); const d = getDefaults(); setDraft(d); setSaved(JSON.stringify(d)); flash('ok', 'All content restored to the original.'); }
    catch (e) { flash('error', e.message); } finally { setBusy(false); }
  };
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `site-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const importJson = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error();
        setDraft(deepMerge(getDefaults(), data));
        flash('ok', 'Backup loaded into the editor. Review it, then save.');
      } catch { flash('error', 'That file is not a valid content backup (.json).'); }
    };
    r.readAsText(file);
  };
  const signOut = () => {
    if (dirty && !window.confirm('You have unsaved changes. Log out anyway?')) return;
    logout(); setAuthed(false);
  };
  const go = (key) => { navigate(`/admin/${key}`); setNavOpen(false); setFilter(''); window.scrollTo(0, 0); };

  return (
    <div className="adm">
      <header className="adm-top">
        <button type="button" className="adm-menu" aria-label="Sections" onClick={() => setNavOpen((v) => !v)}>☰</button>
        <strong className="adm-top__title">{live.site?.name} <span>admin</span></strong>
        <span className={`adm-state ${dirty ? 'is-dirty' : ''}`}>{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
        <div className="adm-top__actions">
          <a className="adm-btn adm-btn--ghost" href={PREVIEW[active]} target="_blank" rel="noreferrer">View page ↗</a>
          {dirty && <button type="button" className="adm-btn adm-btn--ghost" onClick={discard} disabled={busy}>Discard</button>}
          <button type="button" className="adm-btn adm-btn--primary" onClick={save} disabled={!dirty || busy}>{busy ? 'Saving…' : 'Save changes'}</button>
        </div>
      </header>

      {status && (
        <div className={`adm-status ${status.kind === 'error' ? 'is-error' : ''}`} role="status">
          <span>{status.text}</span>
          <button type="button" aria-label="Dismiss" onClick={() => setStatus(null)}>✕</button>
        </div>
      )}
      {!isServerAvailable() && (
        <div className="adm-status is-warn">
          <span>Running without the content server, so saves stay in this browser. Run the site with <code>npm run dev</code> or <code>npm run preview</code> to save for everyone.</span>
        </div>
      )}

      <div className="adm-body">
        <aside className={`adm-side ${navOpen ? 'is-open' : ''}`}>
          <nav aria-label="Content sections">
            {SECTIONS.map((s) => {
              const changed = JSON.stringify(draft[s.key]) !== JSON.stringify(JSON.parse(saved)[s.key]);
              return (
                <button key={s.key} type="button" className={`adm-side__link ${s.key === active ? 'is-active' : ''}`} onClick={() => go(s.key)}>
                  {s.label}{changed && <span className="adm-dot" aria-label="unsaved" />}
                </button>
              );
            })}
          </nav>
          <div className="adm-side__tools">
            <p className="adm-label">Backup &amp; restore</p>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={exportJson}>Export backup</button>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={() => fileRef.current?.click()}>Import backup</button>
            <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importJson} />
            <button type="button" className="adm-btn adm-btn--danger" onClick={resetAll} disabled={busy}>Restore original site</button>
            <hr />
            <Link to="/" className="adm-btn adm-btn--ghost">← Website</Link>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={signOut}>Log out</button>
          </div>
        </aside>

        <main className="adm-main">
          <div className="adm-main__head">
            <div>
              <h1>{section.label}</h1>
              {section.note && <p className="adm-muted">{section.note}</p>}
            </div>
            <div className="adm-row">
              <input className="adm-input adm-search" type="search" placeholder="Find text in this section" value={filter}
                onChange={(e) => setFilter(e.target.value.toLowerCase())} aria-label="Find text in this section" />
              <button type="button" className="adm-btn adm-btn--ghost" onClick={resetSection}>Restore section</button>
            </div>
          </div>
          {sectionDirty && <p className="adm-hint">This section has unsaved edits.</p>}
          <p className="adm-hint">Tip: <code>{'{count}'}</code> in a heading is replaced with the number of items in its list. Press Ctrl/⌘ + S to save.</p>
          <SectionEditor key={active} sectionKey={active} value={draft[active]} defaultValue={defaults[active]} onChange={setSection} filter={filter.trim()} />
        </main>
      </div>
    </div>
  );
}
