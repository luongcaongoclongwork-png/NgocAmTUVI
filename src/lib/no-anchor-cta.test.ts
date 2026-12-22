import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

/**
 * Regression guard: the site used to loop CTAs between /dich-vu and the
 * homepage's #lien-he anchor (see project history) before /lien-he became a
 * real page. Every source file is checked, so no page, old or new, can
 * silently reintroduce it.
 */
const SRC = path.join(process.cwd(), "src");
const files = (fs.readdirSync(SRC, { recursive: true }) as string[]).filter((f) => /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f));

describe("no CTA links to the retired #lien-he anchor", () => {
  it("finds the source files to check", () => {
    expect(files.length).toBeGreaterThan(100);
  });

  it('no source file contains "/#lien-he"', () => {
    const offenders = files.filter((f) => fs.readFileSync(path.join(SRC, f), "utf8").includes("/#lien-he"));
    expect(offenders).toEqual([]);
  });
});
