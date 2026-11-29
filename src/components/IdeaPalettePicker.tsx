"use client";

import { useEffect, useState } from "react";

const palettes = [
  { id: "original", name: "Original confetti", colors: ["#c2255c", "#f4b8d2", "#f7e989", "#c8def7"] },
  { id: "twilight", name: "Twilight peach", colors: ["#241040", "#944c76", "#e56b6f", "#f7c873"] },
  { id: "coastal", name: "Coastal studio", colors: ["#0b3d5c", "#277da1", "#f9c74f", "#f9844a"] },
  { id: "garden", name: "Garden party", colors: ["#2f3e2a", "#6a994e", "#dda15e", "#bc4749"] },
  { id: "kaleidoscope", name: "Kaleidoscope", colors: ["#101d42", "#6565b3", "#96c8f0", "#bce9e5"] },
  { id: "prism", name: "Prism shuffle", colors: ["#2a0a2e", "#8c4477", "#f0adb9", "#e5d5ed"] },
] as const;

type PaletteId = (typeof palettes)[number]["id"];

export default function IdeaPalettePicker() {
  const [palette, setPalette] = useState<PaletteId>("original");

  function applyPalette(nextPalette: PaletteId) {
    document.documentElement.setAttribute("data-palette", nextPalette);
  }

  useEffect(() => {
    const savedPalette = window.localStorage.getItem("idea-corner-palette") as PaletteId | null;
    if (savedPalette && palettes.some(({ id }) => id === savedPalette)) {
      applyPalette(savedPalette);
      const frame = window.requestAnimationFrame(() => setPalette(savedPalette));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  return (
    <div className="palette-picker">
      <label htmlFor="idea-palette">palette switcher</label>
      <div className="palette-control">
        <span className="palette-swatches" aria-hidden="true">
          {palettes.find(({ id }) => id === palette)?.colors.map((color) => (
            <i key={color} style={{ backgroundColor: color }} />
          ))}
        </span>
        <select
          id="idea-palette"
          value={palette}
          onChange={(event) => {
            const nextPalette = event.target.value as PaletteId;
            setPalette(nextPalette);
            applyPalette(nextPalette);
            window.localStorage.setItem("idea-corner-palette", nextPalette);
          }}
        >
          {palettes.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </div>
    </div>
  );
}
