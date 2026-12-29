import { describe, expect, it } from "vitest";
import { merge } from "../src/merge";

describe("merge", () => {
  it("merges three collections in ascending order", () => {
    expect(merge([1, 4, 7], [2, 5, 8], [9, 6, 3, 0])).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("keeps duplicates", () => {
    expect(merge([0, 2, 2], [2, 3], [3, 2, 0])).toEqual([0, 0, 2, 2, 2, 2, 3, 3]);
  });

  it("returns [] when all are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it.each([
    [[1, 2], [], []],
    [[], [1, 2], []],
    [[], [], [2, 1]],
  ])("works when only one collection has data: %j %j %j", (a, b, c) => {
    expect(merge(a, b, c)).toEqual([1, 2]);
  });

  it("handles different lengths", () => {
    expect(merge([10], [1, 2, 3, 4], [20, 0])).toEqual([0, 1, 2, 3, 4, 10, 20]);
  });

  it("does not modify the inputs", () => {
    const a = [1];
    const b = [2];
    const c = [3, 0];
    merge(a, b, c);
    expect([a, b, c]).toEqual([[1], [2], [3, 0]]);
  });
});
