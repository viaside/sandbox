import { Grid } from "./Grid";

export class Renderer {
  ctx: CanvasRenderingContext2D;
  grid: Grid;
  cellSize = 20;

  constructor(ctx: CanvasRenderingContext2D, grid: Grid) {
    this.ctx = ctx;
    this.grid = grid;
  }

  resize(canvas: HTMLCanvasElement) {
    const { innerWidth, innerHeight } = window;

    const size = Math.min(
      innerWidth / this.grid.width,
      innerHeight / this.grid.height
    );

    this.cellSize = size;
    canvas.width = this.grid.width * size;
    canvas.height = this.grid.height * size;
  }

  draw() {
    const { ctx, grid, cellSize } = this;

    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    for (let y = 0; y < grid.height; y++) {
      for (let x = 0; x < grid.width; x++) {
        const cell = grid.get(x, y);

        if (cell === 1) ctx.fillStyle = "#e2c28b"; // песок
        else if (cell === 2) ctx.fillStyle = "#3aa0ff"; // вода
        else ctx.fillStyle = "#f4f6f8"; // воздух

        ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
      }
    }

    // сетка
    ctx.strokeStyle = "rgba(0,0,0,0.1)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= grid.width; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cellSize, 0);
      ctx.lineTo(x * cellSize, grid.height * cellSize);
      ctx.stroke();
    }

    for (let y = 0; y <= grid.height; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * cellSize);
      ctx.lineTo(grid.width * cellSize, y * cellSize);
      ctx.stroke();
    }
  }
}
