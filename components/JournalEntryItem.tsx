"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { JournalEntry } from "@/data/journal";

export default function JournalEntryItem({ entry }: { entry: JournalEntry }) {
  const { ref, visible } = useScrollReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      className={`entry${visible ? " visible" : ""}`}
    >
      <div className="entry-meta">
        <span className="index">{entry.index}</span>
        {entry.date}
      </div>
      <div className="entry-body">
        <h3>{entry.title}</h3>
        <p>{entry.description}</p>
      </div>
      <dl className="entry-specs">
        {entry.specs.map((spec) => (
          <span className="spec-row" key={spec.label}>
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </span>
        ))}
      </dl>
    </article>
  );
}
