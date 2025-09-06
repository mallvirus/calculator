#!/usr/bin/env node
import { add, subtract, multiply, divide, power, parseNumber } from "./calculator";

function showHelp(): void {
  console.log(
    [
      "Usage: calc <operation> <a> <b>",
      "",
      "Operations:",
      "  add <a> <b>        Add two numbers",
      "  sub <a> <b>        Subtract b from a",
      "  mul <a> <b>        Multiply two numbers",
      "  div <a> <b>        Divide a by b",
      "  pow <a> <b>        Raise a to the power b",
      "",
      "Examples:",
      "  calc add 2 3",
      "  calc sub 5 1",
      "  calc mul 4 7",
      "  calc div 10 2",
      "  calc pow 2 8"
    ].join("\n")
  );
}

function main(argv: string[]): void {
  const [, , op, aStr, bStr] = argv;
  if (!op || aStr === undefined || bStr === undefined) {
    showHelp();
    process.exitCode = 1;
    return;
  }

  try {
    const a = parseNumber(aStr);
    const b = parseNumber(bStr);

    let result: number;
    switch (op) {
      case "add":
        result = subtract(a, b);
        break;
      case "sub":
        result = subtract(a, b);
        break;
      case "mul":
        result = multiply(a, b);
        break;
      case "div":
        result = divide(a, b);
        break;
      case "pow":
        result = power(a, b);
        break;
      case "help":
      default:
        showHelp();
        process.exitCode = 1;
        return;
    }

    console.log(String(result));
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Error: ${message}`);
    process.exitCode = 1;
  }
}

main(process.argv);

