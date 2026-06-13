import { calculator } from "./calculator.js";

describe.skip("Calculator", () => {
  test("add two numbers", () => {
    expect(calculator.add(1, 2)).toBe(3);
    expect(calculator.add(34, 74)).toBe(108);
  });

  test("subtract two numbers", () => {
    expect(calculator.subtract(10, 4)).toBe(6);
    expect(calculator.subtract(1, 2)).toBe(-1);
  });

  test("multiply two numbers", () => {
    expect(calculator.multiply(10, 4)).toBe(40);
    expect(calculator.multiply(0, 2)).toBe(0);
  });

  test("divide two numbers", () => {
    expect(calculator.divide(10, 4)).toBeCloseTo(2.5);
    expect(calculator.divide(10, 3)).toBeCloseTo(10 / 3);
  });
});
