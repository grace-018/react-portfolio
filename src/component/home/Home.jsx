import { Typography, Box, Stack, Button, Grid, Paper } from "@mui/material";
import { Link as ScrollLink } from "react-scroll";
import { FiArrowRight } from "react-icons/fi";
import { hero, stats, proAdvisorBadge } from "../../data/profile";

function FloatingBadge({ title, sub, sx }) {
  return (
    <Paper
      elevation={0}
      sx={{
        position: "absolute",
        px: 2,
        py: 1.25,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 12px 30px rgba(19, 32, 43, 0.12)",
        display: { xs: "none", sm: "block" },
        ...sx,
      }}
    >
      <Typography variant="body2" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {sub}
      </Typography>
    </Paper>
  );
}

function Home() {
  return (
    <>
      <Box
        id="home"
        sx={{
          width: "100%",
          boxSizing: "border-box",
          bgcolor: "background.default",
          px: { xs: 2.5, sm: 4 },
          pt: { xs: 5, md: 8 },
          pb: { xs: 8, md: 12 },
        }}
      >
        <Box sx={{ maxWidth: 1180, mx: "auto" }}>
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          <Grid item xs={12} md={7}>
            <Stack spacing={3}>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{
                  alignSelf: "flex-start",
                  px: 1.75,
                  py: 0.75,
                  borderRadius: 999,
                  bgcolor: "background.alt",
                  color: "primary.main",
                }}
              >
                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#2BA36B" }} />
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {hero.availability}
                </Typography>
              </Stack>

              <Box>
                <Typography sx={{ fontSize: "1.15rem", color: "text.secondary", fontWeight: 600 }}>
                  {hero.greeting}
                </Typography>
                <Typography
                  variant="h1"
                  sx={{ fontSize: { xs: "3rem", sm: "3.8rem", md: "4.6rem" }, lineHeight: 1.02, mt: 0.5 }}
                >
                  {hero.name}
                </Typography>
              </Box>

              <Typography
                component="p"
                sx={{
                  fontFamily: "Fraunces",
                  fontStyle: "italic",
                  fontSize: { xs: "1.35rem", md: "1.7rem" },
                  color: "primary.main",
                  lineHeight: 1.3,
                }}
              >
                {hero.headline}
              </Typography>

              <Typography sx={{ fontSize: "1.1rem", color: "text.secondary", maxWidth: 560, lineHeight: 1.7 }}>
                {hero.pitch}
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ pt: 1 }}>
                <ScrollLink to="projects" smooth={true} offset={-72}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<FiArrowRight />}
                    sx={{
                      width: { xs: "100%", sm: "auto" },
                      bgcolor: "accent.main",
                      color: "accent.contrastText",
                      "&:hover": { bgcolor: "#C4861A" },
                    }}
                  >
                    See My Work
                  </Button>
                </ScrollLink>
                <ScrollLink to="contact" smooth={true} offset={-72}>
                  <Button variant="outlined" size="large" sx={{ width: { xs: "100%", sm: "auto" }, borderWidth: 2, "&:hover": { borderWidth: 2 } }}>
                    Get In Touch
                  </Button>
                </ScrollLink>
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={5}>
            <Box sx={{ position: "relative", maxWidth: { xs: 300, sm: 360, md: 400 }, mx: "auto" }}>
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  transform: { xs: "translate(12px, 12px)", md: "translate(18px, 18px)" },
                  borderRadius: "28px",
                  bgcolor: "accent.main",
                }}
              />
              <Box
                component="img"
                src="/assets/grace.png"
                alt="Mary Grace Sio"
                sx={{
                  position: "relative",
                  display: "block",
                  width: "100%",
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                  borderRadius: "28px",
                  bgcolor: "background.alt",
                  boxShadow: "0 24px 50px rgba(19, 32, 43, 0.18)",
                }}
              />
              <Box
                component="img"
                src={proAdvisorBadge.src}
                alt={proAdvisorBadge.alt}
                sx={{
                  position: "absolute",
                  top: { xs: 16, sm: 24 },
                  left: { xs: -14, sm: -40 },
                  width: { xs: 78, sm: 104 },
                  height: "auto",
                  filter: "drop-shadow(0 10px 18px rgba(19, 32, 43, 0.22))",
                }}
              />
              <FloatingBadge title="CS Professional" sub="Rating 91.23" sx={{ bottom: 40, right: -28 }} />
            </Box>
          </Grid>
        </Grid>
        </Box>
      </Box>

      <Box sx={{ bgcolor: "primary.main", color: "#FFFFFF", px: { xs: 2.5, sm: 4 }, py: { xs: 5, md: 6 } }}>
        <Box sx={{ maxWidth: 1180, mx: "auto" }}>
        <Grid container spacing={4}>
          {stats.map((s) => (
            <Grid item xs={6} md={3} key={s.label}>
              <Typography sx={{ fontFamily: "Fraunces", fontWeight: 600, fontSize: { xs: "2rem", md: "2.6rem" }, color: "accent.main" }}>
                {s.value}
              </Typography>
              <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)", maxWidth: 220 }}>
                {s.label}
              </Typography>
            </Grid>
          ))}
        </Grid>
        </Box>
      </Box>
    </>
  );
}

export default Home;
