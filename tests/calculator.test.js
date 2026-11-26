// Unit tests for the pure helper functions.
const { parseNumber, add, multiply } = require("../lib/calculator");

describe("parseNumber", () => {
  test("parses numeric strings", () => {
    expect(parseNumber("42")).toBe(42);
    expect(parseNumber("-3.5")).toBe(-3.5);
  });

  test("returns NaN for missing, empty or invalid input", () => {
    expect(parseNumber(undefined)).toBeNaN();
    expect(parseNumber("")).toBeNaN();
    expect(parseNumber("   ")).toBeNaN();
    expect(parseNumber("abc")).toBeNaN();
  });
});

describe("add", () => {
  test("adds two numbers", () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
  });
});

describe("multiply", () => {
  test("multiplies two numbers", () => {
    expect(multiply(4, 5)).toBe(20);
    expect(multiply(7, 0)).toBe(0);
  });
});
