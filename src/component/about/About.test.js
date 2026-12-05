const fs = require("fs");
const path = require("path");
const source = () => fs.readFileSync(path.join(__dirname, "About.jsx"), "utf8");

test("About does not use a scrollbar-inclusive 100vw width", () => {
  expect(source()).not.toMatch(/100vw/);
});

test("About uses theme tokens, not hardcoded hex backgrounds", () => {
  expect(source()).toMatch(/background\.alt/);
  expect(source()).not.toMatch(/bgcolor:\s*"#/);
});

test("track cards have a hover lift", () => {
  expect(source()).toMatch(/translateY/);
});
