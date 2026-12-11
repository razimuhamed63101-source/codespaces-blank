import { useState } from 'react';
import { HIDDEN, HINTS, CHOICES, MAP_PATHS, humanize, isLong, itemTitle, blankLike, slugify } from './schema';

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const uid = (() => { let i = 0; return (p) => `f-${p.replace(/[^a-z0-9]/gi, '-')}-${i++}`; })();

/* ---------- Leaf inputs ---------- */

function ImageInput({ id, value, onChange }) {
  const [err, setErr] = useState('');
  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5e6) { setErr('Choose an image under 1.5 MB.'); return; }
    const r = new FileReader();
    r.onload = () => { setErr(''); onChange(r.result); };
    r.readAsDataURL(file);
  };
  return (
    <div className="adm-image">
      {value && <img src={value} alt="" />}
      <input id={id} className="adm-input" value={value?.startsWith('data:') ? '(uploaded image)' : value || ''}
        onChange={(e) => onChange(e.target.value)} placeholder="https://… or upload" readOnly={value?.startsWith('data:')} />
      <div className="adm-row">
        <label className="adm-btn adm-btn--ghost">Upload image<input type="file" accept="image/*" hidden onChange={onFile} /></label>
        {value && <button type="button" className="adm-btn adm-btn--ghost" onClick={() => onChange('')}>Use default logo</button>}
      </div>
      {err && <p className="adm-error">{err}</p>}
    </div>
  );
}

function Leaf({ k, value, onChange, path }) {
  const [id] = useState(() => uid(path));
  const label = humanize(k);
  const hint = HINTS[k];

  if (typeof value === 'boolean') {
    return (
      <label className="adm-check" htmlFor={id}>
        <input id={id} type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
        <span>{label}</span>
      </label>
    );
  }

  let input;
  if (k === 'logoUrl') input = <ImageInput id={id} value={value} onChange={onChange} />;
  else if (typeof value === 'number') {
    input = <input id={id} type="number" className="adm-input adm-input--num" value={value}
      onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))} />;
  } else if (CHOICES[k]) {
    const opts = CHOICES[k].includes(value) ? CHOICES[k] : [value, ...CHOICES[k]];
    input = (
      <select id={id} className="adm-input" value={value} onChange={(e) => onChange(e.target.value)}>
        {opts.map((o) => <option key={o} value={o}>{o || '(none)'}</option>)}
      </select>
    );
  } else if (k === 'slug') {
    input = <input id={id} className="adm-input" value={value} onChange={(e) => onChange(slugify(e.target.value))} />;
  } else if (isLong(k, value)) {
    input = <textarea id={id} className="adm-input adm-textarea" rows={Math.min(10, Math.max(3, Math.ceil(String(value).length / 90)))}
      value={value} onChange={(e) => onChange(e.target.value)} />;
  } else {
    input = <input id={id} className="adm-input" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
  }

  return (
    <div className="adm-field">
      <label className="adm-label" htmlFor={id}>{label}</label>
      {input}
      {hint && <p className="adm-hint">{hint}</p>}
    </div>
  );
}

/* ---------- Containers ---------- */

function ArrayEditor({ k, value, onChange, path, defaultValue }) {
  const [open, setOpen] = useState(() => new Set());
  const simple = value.length ? value.every((v) => typeof v !== 'object') : !(defaultValue?.[0] && typeof defaultValue[0] === 'object');

  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const update = (i, v) => { const n = value.slice(); n[i] = v; onChange(n); };
  const remove = (i) => {
    const name = itemTitle(value[i], i);
    if (!window.confirm(`Delete “${name}”? You can still discard unsaved changes afterwards.`)) return;
    onChange(value.filter((_, j) => j !== i));
  };
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const n = value.slice(); [n[i], n[j]] = [n[j], n[i]]; onChange(n);
    setOpen((s) => { const o = new Set(); s.forEach((x) => o.add(x === i ? j : x === j ? i : x)); return o; });
  };
  const duplicate = (i) => { const n = value.slice(); n.splice(i + 1, 0, JSON.parse(JSON.stringify(value[i]))); onChange(n); };
  const add = () => {
    const model = value[value.length - 1] ?? defaultValue?.[0] ?? '';
    const item = blankLike(model);
    onChange([...value, item]);
    if (typeof item === 'object') setOpen((s) => new Set(s).add(value.length));
  };

  return (
    <div className="adm-group">
      <div className="adm-group__head">
        <span className="adm-label">{humanize(k)} <span className="adm-count">{value.length}</span></span>
      </div>
      {HINTS[k] && <p className="adm-hint">{HINTS[k]}</p>}
      <ul className="adm-list">
        {value.map((item, i) => {
          const isOpen = open.has(i);
          return (
            <li key={i} className={`adm-item ${simple ? 'adm-item--simple' : ''}`}>
              {simple ? (
                <div className="adm-item__simple">
                  {isLong('', item)
                    ? <textarea className="adm-input adm-textarea" rows={3} value={item} aria-label={`${humanize(k)} ${i + 1}`} onChange={(e) => update(i, e.target.value)} />
                    : <input className="adm-input" value={item} aria-label={`${humanize(k)} ${i + 1}`} onChange={(e) => update(i, typeof item === 'number' ? Number(e.target.value) : e.target.value)} />}
                  <ItemTools i={i} n={value.length} move={move} duplicate={duplicate} remove={remove} />
                </div>
              ) : (
                <>
                  <div className="adm-item__bar">
                    <button type="button" className="adm-item__title" aria-expanded={isOpen} onClick={() => toggle(i)}>
                      <span className="adm-caret">{isOpen ? '▾' : '▸'}</span> {itemTitle(item, i)}
                    </button>
                    <ItemTools i={i} n={value.length} move={move} duplicate={duplicate} remove={remove} />
                  </div>
                  {isOpen && (
                    <div className="adm-item__body">
                      <Node value={item} onChange={(v) => update(i, v)} path={`${path}.${i}`} defaultValue={defaultValue?.[i] ?? defaultValue?.[0]} />
                    </div>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
      <button type="button" className="adm-btn adm-btn--add" onClick={add}>+ Add {simple ? 'line' : 'item'}</button>
    </div>
  );
}

function ItemTools({ i, n, move, duplicate, remove }) {
  return (
    <div className="adm-tools">
      <button type="button" title="Move up" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
      <button type="button" title="Move down" aria-label="Move down" disabled={i === n - 1} onClick={() => move(i, 1)}>↓</button>
      <button type="button" title="Duplicate" aria-label="Duplicate" onClick={() => duplicate(i)}>⧉</button>
      <button type="button" title="Delete" aria-label="Delete" className="is-danger" onClick={() => remove(i)}>✕</button>
    </div>
  );
}

function ObjectEditor({ value, onChange, path, defaultValue, k }) {
  const keys = Object.keys(value).filter((x) => !HIDDEN.has(x));
  const leaves = keys.filter((x) => value[x] === null || typeof value[x] !== 'object');
  const nested = keys.filter((x) => value[x] !== null && typeof value[x] === 'object');
  const set = (key, v) => onChange({ ...value, [key]: v });
  const isMap = MAP_PATHS.has(path);

  const addEntry = () => {
    const name = slugify(window.prompt('Short key for the new entry (e.g. "launch"):') || '');
    if (!name || value[name]) return;
    const model = value[keys[keys.length - 1]];
    onChange({ ...value, [name]: blankLike(model) });
  };
  const removeEntry = (key) => {
    if (!window.confirm(`Delete “${key}”?`)) return;
    const n = { ...value }; delete n[key]; onChange(n);
  };

  return (
    <div className="adm-object">
      {leaves.length > 0 && (
        <div className="adm-leaves">
          {leaves.map((key) => (
            <Leaf key={key} k={key} value={value[key] ?? ''} path={`${path}.${key}`} onChange={(v) => set(key, v)} />
          ))}
        </div>
      )}
      {nested.map((key) => (
        Array.isArray(value[key])
          ? <ArrayEditor key={key} k={key} value={value[key]} path={`${path}.${key}`} defaultValue={defaultValue?.[key]} onChange={(v) => set(key, v)} />
          : (
            <fieldset key={key} className="adm-fieldset">
              <legend>{humanize(key)}{isMap && <button type="button" className="adm-link-danger" onClick={() => removeEntry(key)}>Delete</button>}</legend>
              <ObjectEditor k={key} value={value[key]} path={`${path}.${key}`} defaultValue={defaultValue?.[key]} onChange={(v) => set(key, v)} />
            </fieldset>
          )
      ))}
      {isMap && <button type="button" className="adm-btn adm-btn--add" onClick={addEntry}>+ Add {humanize(k || 'entry').toLowerCase()} entry</button>}
    </div>
  );
}

export function Node({ value, onChange, path, defaultValue, k }) {
  if (Array.isArray(value)) return <ArrayEditor k={k} value={value} onChange={onChange} path={path} defaultValue={defaultValue} />;
  if (isObj(value)) return <ObjectEditor k={k} value={value} onChange={onChange} path={path} defaultValue={defaultValue} />;
  return <Leaf k={k} value={value} onChange={onChange} path={path} />;
}

/** Top level of a section: each group gets its own collapsible panel. */
export function SectionEditor({ sectionKey, value, onChange, defaultValue, filter }) {
  const keys = Object.keys(value).filter((x) => !HIDDEN.has(x));
  const leaves = keys.filter((x) => value[x] === null || typeof value[x] !== 'object');
  const groups = keys.filter((x) => value[x] !== null && typeof value[x] === 'object');
  const set = (key, v) => onChange({ ...value, [key]: v });
  const match = (key) => !filter || JSON.stringify(value[key]).toLowerCase().includes(filter) || humanize(key).toLowerCase().includes(filter);

  return (
    <div className="adm-section">
      {leaves.length > 0 && (!filter || leaves.some(match)) && (
        <details className="adm-panel" open>
          <summary>General</summary>
          <div className="adm-panel__body adm-leaves">
            {leaves.filter(match).map((key) => (
              <Leaf key={key} k={key} value={value[key] ?? ''} path={`${sectionKey}.${key}`} onChange={(v) => set(key, v)} />
            ))}
          </div>
        </details>
      )}
      {groups.filter(match).map((key) => (
        <details key={key} className="adm-panel" open={!!filter || groups.length <= 3}>
          <summary>
            {humanize(key)}
            {Array.isArray(value[key]) && <span className="adm-count">{value[key].length}</span>}
          </summary>
          <div className="adm-panel__body">
            <Node k={key} value={value[key]} path={`${sectionKey}.${key}`} defaultValue={defaultValue?.[key]} onChange={(v) => set(key, v)} />
          </div>
        </details>
      ))}
      {filter && !leaves.some(match) && !groups.some(match) && <p className="adm-empty">Nothing in this section matches “{filter}”.</p>}
    </div>
  );
}
