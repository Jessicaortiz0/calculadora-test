import { add, subtract, multiply, divide } from "../utils/math";

describe("Math logic functions", () => {
  it("should add two numbers correctly", () => {
    expect(add(5, 3)).toBe(8);
    expect(add(-2, 2)).toBe(0);
  });

  it("should subtract two numbers correctly", () => {
    expect(subtract(10, 4)).toBe(6);
    expect(subtract(0, 5)).toBe(-5);
  });

  it("should multiply two numbers correctly", () => {
    expect(multiply(3, 4)).toBe(12);
    expect(multiply(-2, 3)).toBe(-6);
  });

  it("should divide two numbers correctly", () => {
    expect(divide(10, 2)).toBe(5);
    expect(divide(9, 3)).toBe(3);
  });

  it("should throw error when dividing by zero", () => {
    expect(() => divide(5, 0)).toThrow("Cannot divide by zero");
  });
});
