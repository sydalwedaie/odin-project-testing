export function capitalize(str) {
  if (typeof str !== "string") return str;
  str = str.toLowerCase();
  return str[0].toUpperCase() + str.slice(1);
}
