import { Typography, Box, Stack, Button, Chip } from "@mui/material";
import { Link as ScrollLink } from "react-scroll";
import { hero } from "../../data/profile";

function Home() {
  return (
    <Box
      id="home"
      display="flex"
      justifyContent="center"
      alignItems="center"
      sx={{
        minHeight: "calc(100vh - 64px)",
        width: "100%",
        boxSizing: "border-box",
        bgcolor: "background.default",
        px: 2,
        py: 6,
      }}
    >
      <Stack spacing={3} alignItems="center" sx={{ maxWidth: 820, textAlign: "center" }}>
        <Typography variant="h5" sx={{ fontFamily: "Didact Gothic", letterSpacing: ".2rem" }}>
          {hero.greeting}
        </Typography>
        <Typography
          variant="h2"
          component="h1"
          sx={{ fontFamily: "Pacifico", fontSize: { xs: "2.6rem", md: "3.75rem" } }}
        >
          {hero.name}
        </Typography>
        <Typography
          variant="h5"
          component="p"
          sx={{ fontWeight: 600, color: "primary.main", fontSize: { xs: "1.2rem", md: "1.5rem" } }}
        >
          {hero.headline}
        </Typography>
        <Typography variant="subtitle1" sx={{ maxWidth: 640, fontSize: "1.1rem" }}>
          {hero.pitch}
        </Typography>

        <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1}>
          {hero.facts.map((fact) => (
            <Chip
              key={fact}
              label={fact}
              variant="outlined"
              sx={{ borderColor: "secondary.main", bgcolor: "background.paper" }}
            />
          ))}
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ pt: 1 }}>
          <ScrollLink to="projects" smooth={true} offset={-64}>
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: "accent.main",
                color: "accent.contrastText",
                "&:hover": { bgcolor: "primary.main" },
              }}
            >
              See My Work
            </Button>
          </ScrollLink>
          <ScrollLink to="contact" smooth={true} offset={-64}>
            <Button
              variant="outlined"
              size="large"
              sx={{ borderColor: "accent.main", color: "accent.main" }}
            >
              Get In Touch
            </Button>
          </ScrollLink>
        </Stack>
      </Stack>
    </Box>
  );
}

export default Home;
