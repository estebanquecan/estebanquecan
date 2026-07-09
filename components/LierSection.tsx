import { lierCells } from "@/data/lier";
import GridBackground from "./GridBackground";

export default function LierSection() {
  return (
    <section id="lier">
      <GridBackground />
      <div className="lier-wrap">
        <div className="lier-mark">
          LIE<span>R</span>
        </div>
        <div className="lier-tag">
          Laboratorio personal — investigación, experimentación, desarrollo
        </div>
        <p className="lier-intro">
          LIER es el espacio sin cliente. Donde una idea se prueba antes de
          saber si sirve para algo. Geometría, materiales y automatización,
          sin la presión de un entregable.
        </p>

        <div className="lier-grid">
          {lierCells.map((cell) => (
            <div className="lier-cell" key={cell.title}>
              <div className="tag">{cell.tag}</div>
              <h4>{cell.title}</h4>
              <p>{cell.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
