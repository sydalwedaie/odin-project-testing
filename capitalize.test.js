import { capitalize } from "./capitalize.js";

describe.skip("Capitalize function", () => {
  test("Capitalize all lowercase word", () => {
    expect(capitalize("hello")).toBe("Hello");
    expect(capitalize("bye")).toBe("Bye");
  });

  test("Capitalize already capitalized word", () => {
    expect(capitalize("Hello")).toBe("Hello");
    expect(capitalize("Bye")).toBe("Bye");
  });

  test("Capitalize mix capitalizations", () => {
    expect(capitalize("hEllO")).toBe("Hello");
    expect(capitalize("bYE")).toBe("Bye");
  });

  test("Capitalize sentences", () => {
    expect(capitalize("hello there")).toBe("Hello there");
    expect(capitalize("bYE Bye")).toBe("Bye bye");
  });

  test("Capitalize words with mixed numbers and symbols", () => {
    expect(capitalize("hello123")).toBe("Hello123");
    expect(capitalize("Hello#23")).toBe("Hello#23");
    expect(capitalize("123hello")).toBe("123hello");
  });

  test("Ignore non-string types", () => {
    expect(capitalize(123)).toBe(123);
    expect(capitalize([1, 2])).toEqual([1, 2]);
    expect(capitalize({ a: 1 })).toEqual({ a: 1 });
  });
});
