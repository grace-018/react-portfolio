import { Avatar, Typography, Stack, Box, Grid, Card, CardContent, Chip } from "@mui/material";
import { about } from "../../data/profile";

function About() {
  return (
    <Box
      id="about"
      display="flex"
      justifyContent="center"
      sx={{
        width: "100%",
        bgcolor: "background.alt",
        paddingTop: { xs: 4, md: 8 },
        paddingBottom: { xs: 6, md: 10 },
      }}
    >
      <Stack spacing={5} sx={{ width: "88%", maxWidth: 1200 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, textAlign: "center" }}>
          About Me
        </Typography>

        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 3, md: 6 }}
          alignItems="center"
        >
          <Avatar
            alt="Mary Grace Sio"
            src="/assets/grace.png"
            sx={{
              width: { xs: 220, md: 280 },
              height: { xs: 220, md: 280 },
              flexShrink: 0,
              boxShadow: "0 8px 24px rgba(101, 69, 31, 0.35)",
              border: "4px solid",
              borderColor: "background.default",
            }}
          />
          <Stack spacing={2}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              {about.lead}
            </Typography>
            {about.body.map((p) => (
              <Typography key={p.slice(0, 20)} variant="subtitle1" sx={{ fontSize: "1.05rem" }}>
                {p}
              </Typography>
            ))}
          </Stack>
        </Stack>

        <Typography variant="h5" sx={{ fontWeight: 600, textAlign: "center", pt: 2 }}>
          How I Can Help Your Team
        </Typography>
        <Grid container spacing={3} sx={{ "&&": { ml: -3 } }}>
          {about.tracks.map((track) => (
            <Grid item xs={12} sm={6} md={3} key={track.title}>
              <Card
                sx={{
                  height: "100%",
                  borderTop: "4px solid",
                  borderColor: "accent.main",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1.3, mb: 1 }}>
                    {track.title}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {track.summary}
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mb: 2 }}>
                    {track.tools.map((t) => (
                      <Chip key={t} label={t} size="small" sx={{ bgcolor: "background.alt" }} />
                    ))}
                  </Stack>
                  <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic" }}>
                    {track.proof}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Box>
  );
}

export default About;
