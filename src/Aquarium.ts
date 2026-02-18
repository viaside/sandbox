import { Grid } from "./Grid";

export class Aquarium {
  grid: Grid;

  constructor(grid: Grid) {
    this.grid = grid;
  }

  fillWater(percent: number) {
    this.grid.clearWater();

    const targetRows = Math.floor(this.grid.height * percent);

    const visited = new Set<string>();
    const queue: [number, number][] = [];

    // стартовые точки — нижний ряд
    const startY = this.grid.height - 1;

    for (let x = 0; x < this.grid.width; x++) {
      if (this.grid.get(x, startY) !== 1) {
        queue.push([x, startY]);
      }
    }

    const dirs = [
      [1, 0],
      [-1, 0],
      [0, -1],
      [0, 1],
    ];

    while (queue.length) {
      const [x, y] = queue.shift()!;
      const key = `${x},${y}`;
      if (visited.has(key)) continue;
      visited.add(key);

      if (!this.grid.inBounds(x, y)) continue;
      if (this.grid.get(x, y) === 1) continue;

      const waterHeight = this.grid.height - y;
      if (waterHeight > targetRows) continue;

      this.grid.set(x, y, 2);

      for (const [dx, dy] of dirs) {
        queue.push([x + dx, y + dy]);
      }
    }
  }
}
