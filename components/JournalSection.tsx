import { journalEntries } from "@/data/journal";
import JournalEntryItem from "./JournalEntryItem";

export default function JournalSection() {
  return (
    <section id="bitacora">
      <div className="section-head">
        <h2>Bitácora</h2>
        <p>
          Entradas fechadas. Cada una documenta un problema geométrico o
          mecánico, no un producto terminado.
        </p>
      </div>

      <div className="journal">
        {journalEntries.map((entry) => (
          <JournalEntryItem key={entry.index} entry={entry} />
        ))}
      </div>
    </section>
  );
}
