export interface LierCell {
  tag: string;
  title: string;
  description: string;
}

export const lierCells: LierCell[] = [
  {
    tag: "Geometría",
    title: "Superficies desplegables",
    description:
      "Exploración de curvatura gaussiana como criterio de diseño, no como restricción posterior.",
  },
  {
    tag: "Automatización",
    title: "Herramientas internas",
    description:
      "Scripts y flujos que convierten tareas repetitivas de taller en procesos de un clic.",
  },
  {
    tag: "Fabricación",
    title: "Del modelo a la máquina",
    description:
      "Puentes entre geometría computacional y procesos reales de corte, sellado y ensamble.",
  },
];
