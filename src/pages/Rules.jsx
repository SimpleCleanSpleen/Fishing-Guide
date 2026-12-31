import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Callout, PageHeader } from '../components/ui.jsx';
import { useLocation } from '../context/LocationContext.jsx';
import { FIRST_AID, HANDLING_BASICS, HAZARDS } from '../data/handling.js';

// Limits for one stretch of water: the location's base table with that water's
// exceptions on top. `replaceBase` is for waters with a rulebook of their own (tidal).
function limitsFor(rules, water) {
  return water.replaceBase ? water.limits : { ...rules.base, ...water.limits };
}

export default function Rules() {
  const { location } = useLocation();
  // Remount on location change so the chosen water always belongs to the location.
  return <LocationRules key={location.id} location={location} />;
}

function LocationRules({ location }) {
  const { rules, regulations } = location;
  const [waterId, setWaterId] = useState(rules.waters[0].id);
  const water = rules.waters.find((w) => w.id === waterId);
  const spots = location.spots.filter((s) => water.spots.includes(s.id));
  const limits = limitsFor(rules, water);

  // Fish listed at this water's spots come first, then the rest.
  const here = new Set(spots.flatMap((s) => s.species));
  const names = Object.keys(limits);
  const isLikely = (n) => here.has(n) || (here.has('Catfish') && n.endsWith('Catfish'));
  const likely = names.filter(isLikely);
  const others = names.filter((n) => !isLikely(n));

  const hazards = HAZARDS.filter((h) => h.species.some((s) => location.commonSpecies.includes(s)));

  return (
    <div className="space-y-4">
      <Link to="/learn" className="text-sm font-medium text-river-700">← Learn</Link>
      <PageHeader title="Fishing Laws & Safe Handling" subtitle={location.name} />

      <section className="card space-y-3">
        <h2 className="text-lg">📏 What can I keep?</h2>
        <label className="block">
          <span className="label">Where are you fishing?</span>
          <select className="input" value={waterId} onChange={(e) => setWaterId(e.target.value)}>
            {rules.waters.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
          </select>
        </label>
        <Callout tone="emerald" icon="✅" title={water.name}>{water.summary}</Callout>
        {!!spots.length && <p className="text-xs text-slate-500">Covers these spots: {spots.map((s) => s.name).join(', ')}.</p>}

        <LimitList title="Fish you're likely to catch here" names={likely} limits={limits} />
        {!!others.length && (
          <details>
            <summary className="cursor-pointer text-sm font-semibold text-river-800">Other fish ({others.length})</summary>
            <div className="mt-2"><LimitList names={others} limits={limits} /></div>
          </details>
        )}

        {!!water.notes.length && (
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
            {water.notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        )}
        <Links links={water.sources} />
        <p className="text-xs text-slate-500">
          {rules.edition} Checked {rules.checked}. This is a plain-language summary, not the law itself: signs at the water and {regulations.agency} have the final say.
        </p>
      </section>

      {rules.minimums && (
        <section className="card space-y-2 text-sm">
          <h2 className="text-lg">📐 Minimum lengths, and where they apply</h2>
          <p className="leading-relaxed">Put back anything shorter than this. The other fish you're likely to catch have no minimum length.</p>
          <ul className="divide-y divide-slate-100">
            {rules.minimums.map((m) => (
              <li key={m.fish} className="py-2">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="font-semibold text-slate-900">{m.fish}</span>
                  <Badge tone="amber">{m.size} or longer</Badge>
                </div>
                <p className="text-slate-600">{m.where}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card space-y-2 text-sm">
        <h2 className="text-lg">↩️ Always put these back</h2>
        <ul className="list-disc space-y-1.5 pl-5 leading-relaxed">{rules.release.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section className="card space-y-2 text-sm">
        <h2 className="text-lg">📜 The rules everywhere here</h2>
        <ul className="list-disc space-y-1.5 pl-5 leading-relaxed">{rules.basics.map((t) => <li key={t}>{t}</li>)}</ul>
        <Links links={rules.links} />
      </section>

      <section className="card space-y-3 text-sm">
        <h2 className="text-lg">🩹 Fish that can hurt you</h2>
        <ul className="space-y-2">
          {hazards.map((h) => (
            <li key={h.id} className="rounded-xl bg-slate-50 p-3 leading-relaxed">
              <p className="font-semibold text-slate-900"><span aria-hidden>{h.icon}</span> {h.title}</p>
              <p className="mt-1"><b>Watch for:</b> {h.danger}</p>
              <p className="mt-1"><b>Hold it like this:</b> {h.how}</p>
            </li>
          ))}
        </ul>
        <h3 className="font-semibold">Every fish, every time</h3>
        <ul className="list-disc space-y-1.5 pl-5 leading-relaxed">{HANDLING_BASICS.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section className="card space-y-2 text-sm">
        <h2 className="text-lg">⛑️ If you get hurt</h2>
        <dl className="space-y-2 leading-relaxed">
          {FIRST_AID.map((f) => (
            <div key={f.title}><dt className="font-semibold text-slate-900">{f.title}</dt><dd>{f.text}</dd></div>
          ))}
        </dl>
      </section>

      <Callout tone="sky" icon="🥶" title="Fishing in winter">
        Cold water is more dangerous than any fish. A fall in can take your breath and your grip within minutes. Stay off wet or icy rocks,
        wear a life jacket near deep or moving water, bring dry clothes, and tell someone where you are.
      </Callout>

      <Link to="/learn/safety" className="block text-sm font-semibold text-river-700">Planning to eat your catch? See the fish advisories →</Link>
    </div>
  );
}

function LimitList({ title, names, limits }) {
  if (!names.length) return null;
  return (
    <div>
      {title && <h3 className="mb-1 text-sm font-semibold">{title}</h3>}
      <ul className="divide-y divide-slate-100 text-sm">
        {names.map((n) => {
          const l = limits[n];
          return (
            <li key={n} className="py-2">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="font-semibold text-slate-900">{n}</span>
                <Badge tone={l.release ? 'rose' : l.size.startsWith('Any size') ? 'emerald' : 'amber'}>{l.size}</Badge>
              </div>
              <p className="text-slate-600">{l.keep}</p>
              {l.note && <p className="text-xs text-slate-500">{l.note}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Links({ links }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer" className="btn-secondary px-3 py-1.5 text-xs">{l.label} ↗</a></li>
      ))}
    </ul>
  );
}
