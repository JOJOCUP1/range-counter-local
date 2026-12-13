import { CountingStore } from "./store";

export class RangeCounter {
  private store: CountingStore;
  private n: number;

  constructor(size: number) {
    if (!Number.isInteger(size) || size <= 0) {
      throw new Error("size must be a positive integer");
    }
    this.n = size;
    this.store = new CountingStore(size);
  }

  add(index: number, delta: number): void {
    this.checkIndex(index);
    this.store.write(index, this.store.read(index) + delta);
  }

  rangeSum(lo: number, hi: number): number {
    this.checkIndex(lo);
    this.checkIndex(hi);
    if (lo > hi) {
      throw new Error("lo must not exceed hi");
    }

    let total = 0;
    for (let i = lo; i <= hi; i++) {
      total += this.store.read(i);
    }
    return total;
  }

  private checkIndex(index: number): void {
    if (!Number.isInteger(index) || index < 0 || index >= this.n) {
      throw new RangeError("index out of range");
    }
  }
}
