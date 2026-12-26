import React, { useEffect, useState } from 'react';
import { SLIDES_DATA } from '../data/fullSeedData';
import Icon from './Icon';

export default function ShowcaseSlider() {
  const [idx, setIdx] = useState(0);
  const slide = SLIDES_DATA[idx];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setIdx((i) => Math.min(SLIDES_DATA.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <div className="slide-stage">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-mark">PF</div>
            <strong style={{ fontSize: 15 }}>PeopleFlow HRMS</strong>
          </div>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.14)', color: '#93c5fd' }}>
            {slide.num} / {SLIDES_DATA.length}
          </span>
        </div>

        <div style={{ padding: '28px 0' }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#60a5fa', marginBottom: 12 }}>
            {slide.eyebrow}
          </div>
          <h2 style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.025em', marginBottom: 14 }}>
            {slide.title}
          </h2>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.82)', lineHeight: 1.55, maxWidth: 680 }}>
            {slide.body}
          </p>
          {slide.stats && (
            <div className="grid grid-4" style={{ marginTop: 26 }}>
              {slide.stats.map(([val, label]) => (
                <div key={label} style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: 12, padding: 14 }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: '#60a5fa' }}>{val}</div>
                  <div style={{ fontSize: 11, textTransform: 'uppercase', opacity: 0.72 }}>{label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.14)', paddingTop: 16, flexWrap: 'wrap', gap: 10 }}>
          <span style={{ fontSize: 12, opacity: 0.65 }}>Use arrow keys or buttons to navigate slides</span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-light btn-sm" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))}>
              <Icon name="chevron-left" size={14} /> Prev
            </button>
            <button type="button" className="btn btn-primary btn-sm" disabled={idx === SLIDES_DATA.length - 1} onClick={() => setIdx((i) => Math.min(SLIDES_DATA.length - 1, i + 1))}>
              Next <Icon name="chevron-right" size={14} />
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 16 }}>
        {SLIDES_DATA.map((s, i) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setIdx(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: i === idx ? 26 : 9,
              height: 9,
              borderRadius: 99,
              border: 0,
              cursor: 'pointer',
              background: i === idx ? 'var(--blue-600)' : '#cbd5e1',
              transition: 'all 0.2s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
}
