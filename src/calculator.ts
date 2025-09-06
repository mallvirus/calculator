export type BinaryOperation = (a: number, b: number) => number;

export const add: BinaryOperation = (a, b) => a + b;
export const subtract: BinaryOperation = (a, b) => a - b;
export const multiply: BinaryOperation = (a, b) => a * b;
export const divide: BinaryOperation = (a, b) => {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
};

export const power: BinaryOperation = (a, b) => Math.pow(a, b);

export function parseNumber(input: string): number {
  const value = Number(input);
  if (Number.isNaN(value)) {
    throw new Error(`Invalid number: ${input}`);
  }
  return value;
}

