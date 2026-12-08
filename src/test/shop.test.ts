import { describe, it, expect } from "vitest";
import { WILAYAS, cartTotal } from "@/lib/shop";

describe("shop rules", () => {
  it("offers all 58 wilayas", () => expect(WILAYAS).toHaveLength(58));
  it("totals price × quantity", () =>
    expect(cartTotal([{ id: "cerave-blemish", qty: 2 }, { id: "balea-parfum-deo", qty: 1 }])).toBe(8650));
});
