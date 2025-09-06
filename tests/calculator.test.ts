import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide, power } from "../src/calculator";

describe("calculator", () => {
  it("adds numbers", () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
  });

  it("subtracts numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  it("multiplies numbers", () => {
    expect(multiply(4, 3)).toBe(12);
  });

  it("divides numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });

  it("throws on divide by zero", () => {
    expect(() => divide(10, 0)).toThrowError(/divide by zero/i);
  });

  it("powers numbers", () => {
    expect(power(2, 8)).toBe(256);
  });
});

