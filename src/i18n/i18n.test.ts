import { describe, expect, it } from "vitest";
import { getDictionary } from "./index";

describe("getDictionary", () => {
  it("returns the English dictionary", () => {
    expect(getDictionary("en").title).toBe("Save One: Nepali Music");
  });

  it("returns the Nepali dictionary", () => {
    expect(getDictionary("ne").title).toBe("सेभ वन: नेपाली संगीत");
  });
});
