import { Box, Stack, Typography, Paper, Grid } from "@mui/material";
import { experience, education, credentials } from "../../data/profile";

function Experience() {
  return (
    <Box
      id="experience"
      display="flex"
      justifyContent="center"
      sx={{
        width: "100%",
        bgcolor: "background.default",
        paddingTop: { xs: 4, md: 8 },
        paddingBottom: { xs: 6, md: 10 },
      }}
    >
      <Stack spacing={5} sx={{ width: "88%", maxWidth: 1000 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, textAlign: "center" }}>
          Experience
        </Typography>

        <Stack spacing={0} sx={{ borderLeft: "3px solid", borderColor: "secondary.main", ml: 1 }}>
          {experience.map((job) => (
            <Box key={job.role} sx={{ position: "relative", pl: { xs: 3, md: 4 }, pb: 4 }}>
              <Box
                sx={{
                  position: "absolute",
                  left: -9,
                  top: 6,
                  width: 15,
                  height: 15,
                  borderRadius: "50%",
                  bgcolor: "accent.main",
                  border: "3px solid",
                  borderColor: "background.default",
                }}
              />
              <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                {job.role}
              </Typography>
              <Typography variant="body1" sx={{ color: "primary.main" }}>
                {job.company}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {job.period}
              </Typography>
              <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                {job.points.map((pt) => (
                  <Typography component="li" variant="body2" key={pt} sx={{ mb: 0.5 }}>
                    {pt}
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Stack>

        <Grid container spacing={3} sx={{ "&&": { ml: -3 } }}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, height: "100%" }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Education
              </Typography>
              <Typography variant="body1">{education.degree}</Typography>
              <Typography variant="body2" color="text.secondary">
                {education.school} · {education.year}
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, height: "100%" }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Certifications, Training & Eligibility
              </Typography>
              <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                {credentials.map((c) => (
                  <Typography component="li" variant="body2" key={c} sx={{ mb: 0.5 }}>
                    {c}
                  </Typography>
                ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Stack>
    </Box>
  );
}

export default Experience;
