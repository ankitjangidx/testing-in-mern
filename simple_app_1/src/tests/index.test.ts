import { describe, expect, it, test } from "@jest/globals";
import { multiply, sum } from "..";

describe("testing sum fn", () => {
    test("should sum 1 and 2 correctly", () => {
      expect(sum(1, 1)).toBe(2);
    });
    test("should sum negative correctly", () => {
        const finalAnswer = sum(-1, -2);
      expect(finalAnswer).toBe(-3);
    });
    
});
describe("testing multiply fn", () => {
    test("should multiply 2 and 2 correctly", () => {
        const finalAnswer= multiply(2,2)
      expect(finalAnswer).toBe(4);
    });
    test("should multiply negative correctly", () => {
        const finalAnswer = sum(-2, -2);
      expect(finalAnswer).toBe(-4);
    });
    
});
