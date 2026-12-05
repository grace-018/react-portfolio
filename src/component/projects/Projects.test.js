const fs = require("fs");
const path = require("path");

test("Projects does not use a scrollbar-inclusive 100vw width", () => {
  const source = fs.readFileSync(path.join(__dirname, "Projects.jsx"), "utf8");
  expect(source).not.toMatch(/100vw/);
});

test("Projects uses the alt section background token", () => {
  const source = fs.readFileSync(path.join(__dirname, "Projects.jsx"), "utf8");
  expect(source).not.toMatch(/background:\s*"#F9F5E7/);
  expect(source).toMatch(/bg="background\.alt"/);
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

test("every project video points to a file in public/videos", () => {
  const data = fs.readFileSync(path.join(__dirname, "../../data/profile.js"), "utf8");
  const videos = [...data.matchAll(/video: "([^"]+)"/g)].map((m) => m[1]);
  expect(videos.length).toBeGreaterThan(0);
  videos.forEach((v) => {
    expect(fs.existsSync(path.join(__dirname, "../../../public", v))).toBe(true);
  });
});

test("cards with a video offer a Watch Demo button", () => {
  const source = fs.readFileSync(path.join(__dirname, "Projects.jsx"), "utf8");
  expect(source).toMatch(/proj\.video &&/);
  expect(source).toMatch(/Watch Demo/);
});

test("demo videos play with their narration (not muted)", () => {
  const source = fs.readFileSync(path.join(__dirname, "Projects.jsx"), "utf8");
  expect(source).not.toMatch(/^\s*muted\s*$/m);
});
