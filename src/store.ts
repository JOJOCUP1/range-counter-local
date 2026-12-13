let ops = 0;

export function resetOps(): void {
  ops = 0;
}

export function getOps(): number {
  return ops;
}

export class CountingStore {
  private data: number[];

  constructor(size: number) {
    this.data = new Array(size).fill(0);
  }

  get size(): number {
    return this.data.length;
  }

  read(i: number): number {
    ops++;
    return this.data[i];
  }

  write(i: number, value: number): void {
    ops++;
    this.data[i] = value;
  }
}
