import { analyzeArray } from "./analyzeArray.js";

describe("analyzeArray", () => {
  test("analyze an array of numbers", () => {
    const expected = {
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    };
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual(expected);
  });

  test("analyze an empty array", () => {
    expect(analyzeArray([])).toEqual({});
  });

  test("analyze arrays with non-number elements", () => {
    expect(analyzeArray([1, 4, "a", true])).toEqual({});
  });
});
