import { caesarCipher } from "./caesarCipher.js";

describe.skip("Caesar Cipher", () => {
  test("shift non-wrapping characters", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd");
    expect(caesarCipher("hello", 3)).toBe("khoor");
  });

  test("shift wrapping characters", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
    expect(caesarCipher("abcxyz", 3)).toBe("defabc");
  });

  test("shift with case preservation", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });

  test("shift with punctuation preservation", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});
