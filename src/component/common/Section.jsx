import { Box, Typography, Stack } from "@mui/material";

// Shared section wrapper: consistent width, spacing and heading style.
export function Section({ id, bg = "background.default", children, sx }) {
  return (
    <Box
      id={id}
      component="section"
      sx={{
        width: "100%",
        boxSizing: "border-box",
        bgcolor: bg,
        px: { xs: 2.5, sm: 4 },
        py: { xs: 8, md: 12 },
        scrollMarginTop: "72px",
        ...sx,
      }}
    >
      <Box sx={{ maxWidth: 1180, mx: "auto" }}>{children}</Box>
    </Box>
  );
}

export function SectionHeading({ eyebrow, title, intro, align = "left", light = false }) {
  return (
    <Stack
      spacing={1.5}
      sx={{
        mb: { xs: 5, md: 7 },
        textAlign: align,
        alignItems: align === "center" ? "center" : "flex-start",
        maxWidth: align === "center" ? 720 : 760,
        mx: align === "center" ? "auto" : 0,
      }}
    >
      <Typography
        variant="overline"
        sx={{ color: light ? "accent.main" : "primary.main", lineHeight: 1.2 }}
      >
        {eyebrow}
      </Typography>
      <Typography
        variant="h3"
        component="h2"
        sx={{ fontSize: { xs: "2rem", md: "2.75rem" }, color: light ? "#FFFFFF" : "text.primary" }}
      >
        {title}
      </Typography>
      {intro && (
        <Typography
          sx={{ fontSize: "1.05rem", color: light ? "rgba(255,255,255,0.75)" : "text.secondary" }}
        >
          {intro}
        </Typography>
      )}
    </Stack>
  );
}
