'use client';

import { DecodeText, Reveal } from './effects';

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = 'left',
  id,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: 'left' | 'center';
  id?: string;
}) {
  // DecodeText animates glyph-by-glyph, so the plain title is exposed separately
  // for screen readers and crawlers.
  return (
    <div className={`flex flex-col gap-4 ${align === 'center' ? 'items-center text-center' : 'items-start'}`}>
      <Reveal as="p" className="eyebrow">
        {eyebrow}
      </Reveal>
      <h2 id={id} className="display max-w-[26ch] text-[#eef0f5]" aria-label={title}>
        <DecodeText text={title} />
        <span className="sr-only">{title}</span>
      </h2>
      {sub && (
        <Reveal as="p" delay={100} decorative className="lead">
          {sub}
        </Reveal>
      )}
    </div>
  );
}
