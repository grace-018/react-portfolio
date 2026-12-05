const fs = require("fs");
const path = require("path");
const source = () => fs.readFileSync(path.join(__dirname, "Footer.jsx"), "utf8");

test("Footer does not use a scrollbar-inclusive 100vw width", () => {
  expect(source()).not.toMatch(/100vw/);
});

test("Footer uses the ink theme token instead of hardcoded hex", () => {
  expect(source()).not.toMatch(/#[0-9A-Fa-f]{6}/);
  expect(source()).toMatch(/ink\.main/);
});
