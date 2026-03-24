import { test, expect, describe } from "@jest/globals";
import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} from "./code";

describe("capitalize module", () => {
  test("should exist", () => {
    expect(capitalize).toBeDefined();
  });

  test("capitalizing with first character capitalized", () => {
    let testCases = [
      {
        input: "bat",
        expecting: "Bat",
      },
      {
        input: "moNKey",
        expecting: "Monkey",
      },
      {
        input: "elEPhanT",
        expecting: "Elephant",
      },
    ];

    testCases.forEach((item) => {
      expect(capitalize(item.input)).toMatch(item.expecting);
    });
  });
});

describe("reverseString module", () => {
  test("should exist", () => {
    expect(reverseString).toBeDefined();
  });

  let input = "bAt";
  let expecting = "tAb";

  test("reversing the string", () => {
    expect(reverseString(input)).toMatch(expecting);
  });
});

describe("calculator module", () => {
  test("should exist calculator", () => {
    expect(calculator).toBeDefined();
  });

  let testCases = [
    { a: 0, b: 0, sum: 0, diff: 0, div: NaN, mul: 0 },
    { a: 0, b: 1, sum: 1, diff: -1, div: 0, mul: 0 },
    { a: 1, b: 0, sum: 1, diff: 1, div: Infinity, mul: 0 },
    { a: 10, b: 2, sum: 12, diff: 8, div: 5, mul: 20 },
    { a: 2, b: 10, sum: 12, diff: -8, div: 0.2, mul: 20 },
    { a: -2, b: -10, sum: -12, diff: 8, div: 0.2, mul: 20 },
    { a: 2, b: -10, sum: -8, diff: 12, div: -0.2, mul: -20 },
    { a: 2.2, b: 10.6, sum: 12.8, diff: -8.4, div: 0.207, mul: 23.32 },
  ];
  const keys = Object.keys(calculator);
  keys.forEach((key) => {
    test(`should exist ${key}`, () => {
      expect(key).toBeDefined();
    });
  });

  testCases.forEach((item) => {
    test(`return add ${item.a}, ${item.b} result`, () => {
      expect(calculator.add(item.a, item.b)).toBeCloseTo(item.sum);
    });
  });

  testCases.forEach((item) => {
    test(`return subtract ${item.a}, ${item.b} result`, () => {
      expect(calculator.subtract(item.a, item.b)).toBeCloseTo(item.diff);
    });
  });

  testCases.forEach((item) => {
    test(`return divide ${item.a}, ${item.b} result`, () => {
      if (item.a && item.b !== 0)
        expect(calculator.divide(item.a, item.b)).toBeCloseTo(item.div);
    });
  });

  testCases.forEach((item) => {
    test(`return multiply ${item.a}, ${item.b} result`, () => {
      expect(calculator.multiply(item.a, item.b)).toBeCloseTo(item.mul);
    });
  });
});

describe("caesarCipher module", () => {
  test("should exist", () => {
    expect(caesarCipher).toBeDefined();
  });

  let testCases = [
    { plainText: "abc", shiftFactor: 3, cipherText: "def" },
    { plainText: "xyz", shiftFactor: 3, cipherText: "abc" },
    { plainText: "HeLLo", shiftFactor: 3, cipherText: "KhOOr" },
    { plainText: "Hello, World!", shiftFactor: 3, cipherText: "Khoor, Zruog!" },
  ];

  testCases.forEach((item) => {
    test("return cipher text", () => {
      expect(caesarCipher(item.plainText, item.shiftFactor)).toMatch(
        item.cipherText,
      );
    });
  });
});

describe("analyzeArray module", () => {
  test("analyzeArray should exist", () => {
    expect(analyzeArray).toBeDefined();
  });

  test("returns object", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });
});
