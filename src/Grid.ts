export type Cell = 0 | 1 | 2;
// 0 = воздух
// 1 = песок
// 2 = вода


export class Grid {
  width: number;
  height: number;
  cells: Cell[][];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.cells = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => 0 as Cell)
    );
  }

  inBounds(x: number, y: number) {
    return x >= 0 && y >= 0 && x < this.width && y < this.height;
  }

  get(x: number, y: number): Cell {
    return this.cells[y][x];
  }

  set(x: number, y: number, value: Cell) {
    this.cells[y][x] = value;
  }

  clearWater() {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (this.cells[y][x] === 2) this.cells[y][x] = 0;
      }
    }
  }
}
