import { reverseString } from "./reverseString.js";

describe.skip("Reverse string", () => {
  test("Reverse words", () => {
    expect(reverseString("hello")).toBe("olleh");
    expect(reverseString("bye")).toBe("eyb");
  });

  test("Reverse sentences", () => {
    expect(reverseString("hello there")).toBe("ereht olleh");
    expect(reverseString("hello there 123")).toBe("321 ereht olleh");
  });

  test("Ignore non-strings", () => {
    expect(reverseString(123)).toBe(123);
  });
});
