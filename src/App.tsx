import React, { useRef, useState, useEffect } from "react";
import { Grid } from "./Grid";
import { Aquarium } from "./Aquarium";
import { Renderer } from "./Renderer";

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [size, setSize] = useState({ w: 24, h: 16 });
  const [started, setStarted] = useState(false);
  const [water, setWater] = useState(30);

  const gridRef = useRef<Grid | null>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const aquariumRef = useRef<Aquarium | null>(null);

  const drawing = useRef(false);
  const erase = useRef(false);

  // init
  useEffect(() => {
    if (!started || !canvasRef.current) return;

    const grid = new Grid(size.w, size.h);
    const ctx = canvasRef.current.getContext("2d")!;
    const renderer = new Renderer(ctx, grid);
    const aquarium = new Aquarium(grid);

    gridRef.current = grid;
    rendererRef.current = renderer;
    aquariumRef.current = aquarium;

    const resize = () => {
      renderer.resize(canvasRef.current!);
      renderer.draw();
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [started]);

  // water update
  useEffect(() => {
    if (!aquariumRef.current || !rendererRef.current) return;
    aquariumRef.current.fillWater(water / 100);
    rendererRef.current.draw();
  }, [water]);

  const paint = (e: React.MouseEvent) => {
    if (!gridRef.current || !rendererRef.current) return;

    const rect = canvasRef.current!.getBoundingClientRect();
    const r = rendererRef.current;

    const x = Math.floor((e.clientX - rect.left) / r.cellSize);
    const y = Math.floor((e.clientY - rect.top) / r.cellSize);

    if (!gridRef.current.inBounds(x, y)) return;

    gridRef.current.set(x, y, erase.current ? 0 : 1);
    aquariumRef.current!.fillWater(water / 100);
    rendererRef.current.draw();
  };

  if (!started) {
    return (
      <div style={{ padding: 20 }}>
        <h3>Размер сетки</h3>
        <input
          type="number"
          value={size.w}
          onChange={(e) => setSize({ ...size, w: +e.target.value })}
        />
        <input
          type="number"
          value={size.h}
          onChange={(e) => setSize({ ...size, h: +e.target.value })}
        />
        <button onClick={() => setStarted(true)}>Создать</button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ padding: 10 }}>
        Уровень воды: {water}%
        <input
          type="range"
          min={0}
          max={100}
          value={water}
          onChange={(e) => setWater(+e.target.value)}
        />
      </div>

      <canvas
        ref={canvasRef}
        onMouseDown={(e) => {
          drawing.current = true;
          erase.current = e.button === 2;
          paint(e);
        }}
        onMouseMove={(e) => drawing.current && paint(e)}
        onMouseUp={() => (drawing.current = false)}
        onContextMenu={(e) => e.preventDefault()}
      />
    </div>
  );
}
