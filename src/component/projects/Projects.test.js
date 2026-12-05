const fs = require("fs");
const path = require("path");

test("Projects does not use a scrollbar-inclusive 100vw width", () => {
  const source = fs.readFileSync(path.join(__dirname, "Projects.jsx"), "utf8");
  expect(source).not.toMatch(/100vw/);
});

test("Projects uses the alt section background token", () => {
  const source = fs.readFileSync(path.join(__dirname, "Projects.jsx"), "utf8");
  expect(source).not.toMatch(/background:\s*"#F9F5E7/);
  expect(source).toMatch(/bgcolor:\s*"background\.alt"/);
});

test("Project cards have a hover transition", () => {
  const source = fs.readFileSync(path.join(__dirname, "Projects.jsx"), "utf8");
  expect(source).toMatch(/&:hover/);
  expect(source).toMatch(/translateY/);
});

const projectSources = () =>
  fs.readFileSync(path.join(__dirname, "Projects.jsx"), "utf8") +
  fs.readFileSync(path.join(__dirname, "../../data/profile.js"), "utf8");

test("Game projects link to their live sites without a GitHub repo", () => {
  const source = projectSources();
  expect(source).toMatch(/panaderya-bituin\.netlify\.app/);
  expect(source).toMatch(/cozy-bakery\.netlify\.app/);
  // Their repos are private, so the Github button must be optional.
  expect(source).toMatch(/proj\.github \?/);
});

test("TripCanvas project entry is preserved", () => {
  const source = projectSources();
  expect(source).toMatch(/TripCanvas/);
  expect(source).toMatch(/tripcanvas\.netlify\.app/);
});

test("projects can be filtered by track", () => {
  const source = projectSources();
  expect(source).toMatch(/projectFilters/);
  expect(source).toMatch(/p\.tracks\.includes\(filter\)/);
});
