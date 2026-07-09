export interface JournalSpec {
  label: string;
  value: string;
}

export interface JournalEntry {
  index: string;
  date: string;
  title: string;
  description: string;
  specs: JournalSpec[];
}

export const journalEntries: JournalEntry[] = [
  {
    index: "01",
    date: "2026 — en curso",
    title: "Visor NURBS para archivos .3dm",
    description:
      "Visor web nativo para geometría de Rhino, construido sobre rhino3dm.js. Soporte directo de NURBS y BREP sin conversión a malla previa, modos de render sombreado y selección por clic sobre la geometría real.",
    specs: [
      { label: "Motor", value: "rhino3dm.js" },
      { label: "Geometría", value: "NURBS / BREP" },
      { label: "Estado", value: "Iterando manejo de errores" },
    ],
  },
  {
    index: "02",
    date: "2026",
    title: "De malla a superficie: reingeniería de una figura inflable",
    description:
      "Reconstrucción de una malla escaneada de una figura estilizada en superficies NURBS limpias y desplegables, listas para patronaje y fabricación en inflable. Ejecutado en Rhino 8 vía integración MCP.",
    specs: [
      { label: "Entrada", value: "Malla escaneada" },
      { label: "Salida", value: "NURBS desplegable" },
      { label: "Destino", value: "Fabricación textil" },
    ],
  },
  {
    index: "03",
    date: "Grasshopper",
    title: "Desdoblado de superficies de doble curvatura",
    description:
      "Pipeline en GhPython para aplanar superficies sinclásticas usando simulación tipo Squisher, con constante de resorte calibrada por curvatura gaussiana y umbral de deformación del 5% para viabilidad en tela.",
    specs: [
      { label: "Método", value: "Trilateración física" },
      { label: "Umbral", value: "5% deformación" },
      { label: "Uso", value: "Patronaje inflable" },
    ],
  },
  {
    index: "04",
    date: "Aeroinflables",
    title: "Del plano 2D al saltarín: geometría paramétrica",
    description:
      "Modelo generado desde una planta arquitectónica: muros con la apertura correcta, torres de esquina, rampa y compartimento de motor, resuelto como geometría parametrizable y no como escultura única.",
    specs: [
      { label: "Entrada", value: "Planta 2D" },
      { label: "Método", value: "Extrusión + boolean" },
      { label: "Categoría", value: "Inflable recreativo" },
    ],
  },
  {
    index: "05",
    date: "Documentación",
    title: "Manual técnico de grandes inflables recreativos",
    description:
      "Documento de referencia para diseño estructural de inflables a gran escala, con marco normativo ASTM/NFPA y criterios de seguridad aplicados a fabricación artesanal e industrial.",
    specs: [
      { label: "Norma", value: "ASTM / NFPA" },
      { label: "Formato", value: "Manual técnico" },
      { label: "Alcance", value: "Diseño estructural" },
    ],
  },
];
