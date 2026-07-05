const {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} = require("./testing-practice");

test("capitalizes the first character of a string", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("reverses a string", () => {
  expect(reverseString("hello")).toBe("olleh");
});

test("adds two numbers", () => {
  expect(calculator.add(2, 3)).toBe(5);
});

test("subtracts two numbers", () => {
  expect(calculator.subtract(5, 3)).toBe(2);
});

test("divides two numbers", () => {
  expect(calculator.divide(8, 2)).toBe(4);
});

test("multiplies two numbers", () => {
  expect(calculator.multiply(4, 3)).toBe(12);
});

test("shifts each letter by 1", () => {
  expect(caesarCipher("abc", 1)).toBe("bcd");
});

test("wraps from z back to a", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("preserves uppercase letters", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("keeps punctuation unchanged", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("returns the average, min, max, and length", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
