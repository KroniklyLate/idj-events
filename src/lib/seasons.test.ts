import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  parseSeasonOverride,
  resolveSeason,
  seasonForDate,
  springStartForYear,
  westernEasterSunday,
} from "./seasons.ts";

function localDate(year: number, month: number, day: number) {
  return new Date(year, month - 1, day);
}

describe("westernEasterSunday", () => {
  it("matches Western Easter for 2027, 2028, and 2029", () => {
    assert.deepEqual(westernEasterSunday(2027), { year: 2027, month: 3, day: 28 });
    assert.deepEqual(westernEasterSunday(2028), { year: 2028, month: 4, day: 16 });
    assert.deepEqual(westernEasterSunday(2029), { year: 2029, month: 4, day: 1 });
  });
});

describe("season boundaries", () => {
  it("starts spring 14 days before Easter 2027", () => {
    assert.deepEqual(springStartForYear(2027), { year: 2027, month: 3, day: 14 });
    assert.equal(seasonForDate(localDate(2027, 3, 13)), "winter");
    assert.equal(seasonForDate(localDate(2027, 3, 14)), "spring");
    assert.equal(seasonForDate(localDate(2027, 3, 28)), "spring");
  });

  it("starts spring 14 days before Easter 2028", () => {
    assert.deepEqual(springStartForYear(2028), { year: 2028, month: 4, day: 2 });
    assert.equal(seasonForDate(localDate(2028, 4, 1)), "winter");
    assert.equal(seasonForDate(localDate(2028, 4, 2)), "spring");
  });

  it("starts spring 14 days before Easter 2029", () => {
    assert.deepEqual(springStartForYear(2029), { year: 2029, month: 3, day: 18 });
    assert.equal(seasonForDate(localDate(2029, 3, 17)), "winter");
    assert.equal(seasonForDate(localDate(2029, 3, 18)), "spring");
  });

  it("switches at August 31, September 1, November 30, and December 1", () => {
    assert.equal(seasonForDate(localDate(2027, 8, 31)), "spring");
    assert.equal(seasonForDate(localDate(2027, 9, 1)), "fall");
    assert.equal(seasonForDate(localDate(2027, 11, 30)), "fall");
    assert.equal(seasonForDate(localDate(2027, 12, 1)), "winter");
    assert.equal(seasonForDate(localDate(2028, 1, 1)), "winter");
  });
});

describe("season override", () => {
  it("accepts winter, spring, and fall query values", () => {
    assert.equal(parseSeasonOverride("?season=fall"), "fall");
    assert.equal(parseSeasonOverride("season=SPRING"), "spring");
    assert.equal(parseSeasonOverride("?season=winter"), "winter");
    assert.equal(parseSeasonOverride("?season=summer"), null);
    assert.equal(resolveSeason(localDate(2027, 1, 1), "?season=fall"), "fall");
    assert.equal(resolveSeason(localDate(2027, 1, 1), ""), "winter");
  });
});
