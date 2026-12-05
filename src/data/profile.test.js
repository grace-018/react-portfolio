const fs = require("fs");
const path = require("path");

test("the Resume link points at a PDF served from this site", () => {
  const data = fs.readFileSync(path.join(__dirname, "profile.js"), "utf8");
  const url = data.match(/export const resumeUrl = "([^"]+)"/)[1];
  expect(url).toMatch(/^\/.+\.pdf$/);
  expect(fs.existsSync(path.join(__dirname, "../../public", url))).toBe(true);
});
