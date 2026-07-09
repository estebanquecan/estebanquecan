"use client";

import { useEffect, useState } from "react";

export default function CoordinateReadout() {
  const [x, setX] = useState("000");
  const [y, setY] = useState("000");

  useEffect(() => {
    function handleMove(e: MouseEvent) {
      setX(String(Math.round(e.clientX)).padStart(3, "0"));
      setY(String(Math.round(e.clientY)).padStart(3, "0"));
    }
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="readout" aria-hidden="true">
      X <span>{x}</span>
      <br />
      Y <span>{y}</span>
    </div>
  );
}
