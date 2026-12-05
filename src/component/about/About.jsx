import { Typography, Stack, Box, Grid, Card, CardContent, Chip } from "@mui/material";
import { FiBookOpen, FiShoppingBag, FiClipboard, FiCode } from "react-icons/fi";
import { about } from "../../data/profile";
import { Section, SectionHeading } from "../common/Section";

const trackIcons = [FiBookOpen, FiShoppingBag, FiClipboard, FiCode];

function About() {
  return (
    <Section id="about" bg="background.default">
      <Grid container spacing={{ xs: 4, md: 8 }} sx={{ mb: { xs: 8, md: 11 } }}>
        <Grid item xs={12} md={5}>
          <SectionHeading eyebrow="About me" title={about.lead} />
        </Grid>
        <Grid item xs={12} md={7}>
          <Stack spacing={2.5} sx={{ pt: { md: 4.5 } }}>
            {about.body.map((p) => (
              <Typography key={p.slice(0, 24)} sx={{ fontSize: "1.1rem", lineHeight: 1.8, color: "text.secondary" }}>
                {p}
              </Typography>
            ))}
          </Stack>
        </Grid>
      </Grid>

      <Box
        sx={{
          bgcolor: "background.alt",
          borderRadius: "28px",
          p: { xs: 3, md: 6 },
        }}
      >
        <SectionHeading
          eyebrow="What I bring"
          title="How I can help your team"
          intro="Four kinds of work I've done for real, each backed by experience, training or a project you can look at."
        />
        <Grid container spacing={3}>
          {about.tracks.map((track, i) => {
            const Icon = trackIcons[i];
            return (
              <Grid item xs={12} sm={6} lg={3} key={track.title}>
                <Card
                  sx={{
                    height: "100%",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": { transform: "translateY(-4px)", boxShadow: "0 18px 40px rgba(19,32,43,0.12)" },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: "14px",
                          bgcolor: "primary.main",
                          color: "#FFFFFF",
                          display: "grid",
                          placeItems: "center",
                          fontSize: 22,
                        }}
                      >
                        <Icon />
                      </Box>
                      <Typography sx={{ fontFamily: "Fraunces", fontSize: "1.6rem", color: "divider", fontWeight: 600 }}>
                        0{i + 1}
                      </Typography>
                    </Stack>
                    <Typography variant="h6" sx={{ lineHeight: 1.3, mb: 1 }}>
                      {track.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
                      {track.summary}
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mb: 2.5 }}>
                      {track.tools.map((t) => (
                        <Chip key={t} label={t} size="small" sx={{ bgcolor: "background.alt", color: "primary.main" }} />
                      ))}
                    </Stack>
                    <Typography
                      variant="body2"
                      sx={{ pt: 2, borderTop: "1px solid", borderColor: "divider", color: "text.primary", fontWeight: 600 }}
                    >
                      {track.proof}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Section>
  );
}

export default About;
