const fs = require("fs");
const path = require("path");
const source = () => fs.readFileSync(path.join(__dirname, "Home.jsx"), "utf8");

test("Home does not use a scrollbar-inclusive 100vw width", () => {
  expect(source()).not.toMatch(/100vw/);
});

test("Home uses theme tokens for background and CTA button", () => {
  expect(source()).toMatch(/background\.default/);
  expect(source()).toMatch(/accent\.main/);
});

test("Home shows the photo with a framed shadow", () => {
  expect(source()).toMatch(/grace\.png/);
  expect(source()).toMatch(/boxShadow/);
});
