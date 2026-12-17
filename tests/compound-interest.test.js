import { expect, it } from "vitest";
import { projectGrowth } from "../src/lib/compound-interest";

const example = {
  initial: 100000,
  deposit: 0,
  rate: 20,
  months: 240,
  frequency: 1,
};

it("matches the 20-year example and separates interest on interest", () => {
  const rows = projectGrowth(example);
  expect(rows[0].balance).toBe(100000);
  expect(rows[12].compound).toBe(0);
  const last = rows.at(-1);
  expect(last.balance).toBeCloseTo(3833759.99);
  expect(last.simple).toBeCloseTo(400000);
  expect(last.compound).toBeCloseTo(3333759.99);
});

it.each([1, 2, 4, 12, 365])("compounds %i times a year", (frequency) => {
  const rows = projectGrowth({ ...example, frequency, months: 12 });
  expect(rows.at(-1).balance).toBeCloseTo(
    100000 * (1 + 0.2 / frequency) ** frequency,
    6,
  );
});

it("applies deposits after interest and credits interest only at quarter end", () => {
  const rows = projectGrowth({
    initial: 1000,
    deposit: 100,
    rate: 12,
    months: 4,
    frequency: 4,
  });
  expect(rows[3]).toMatchObject({
    principal: 1300,
    simple: 33,
    compound: 0,
    balance: 1333,
  });
  expect(rows[4].simple).toBe(46);
  expect(rows[4].compound).toBeCloseTo(0.33);
  expect(rows[4].balance).toBeCloseTo(1446.33);
});

it("keeps all contributions at a zero rate", () => {
  const rows = projectGrowth({
    ...example,
    initial: 0,
    deposit: 50,
    rate: 0,
    months: 5,
  });
  expect(rows.at(-1)).toEqual({
    month: 5,
    principal: 250,
    simple: 0,
    compound: 0,
    balance: 250,
  });
});
