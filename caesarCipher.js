export function caesarCipher(str, shift) {
  return str
    .split("")
    .map((char) => {
      if (!/^[A-Z]$/i.test(char)) return char;

      const charCode = char.charCodeAt(0);

      let shiftedCode = charCode + shift;
      if ((shiftedCode > 90 && shiftedCode < 97) || shiftedCode > 122) {
        shiftedCode -= 26;
      }

      return String.fromCharCode(shiftedCode);
    })
    .join("");
}
