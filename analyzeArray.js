export function analyzeArray(arr) {
  if (arr.length === 0) return {};
  if (arr.some((el) => typeof el !== "number")) return {};
  return {
    average: arr.reduce((prev, curr) => prev + curr, 0) / arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length,
  };
}
