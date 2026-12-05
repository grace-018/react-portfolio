import theme from "./theme";

test("theme exposes the site's teal/amber brand palette", () => {
  expect(theme.palette.primary.main).toBe("#134E4A");
  expect(theme.palette.accent.main).toBe("#D99A29");
  expect(theme.palette.ink.main).toBe("#13202B");
  expect(theme.palette.background.default).toBe("#F7F5F0");
  expect(theme.palette.background.alt).toBe("#EAF1EF");
});

test("theme uses Plus Jakarta Sans for body and Fraunces for headings", () => {
  expect(theme.typography.fontFamily).toMatch(/Plus Jakarta Sans/);
  expect(theme.typography.h1.fontFamily).toMatch(/Fraunces/);
});
