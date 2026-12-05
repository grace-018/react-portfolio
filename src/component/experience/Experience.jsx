import { Box, Stack, Typography, Paper, Grid } from "@mui/material";
import { FiAward, FiCheck } from "react-icons/fi";
import { experience, education, credentials, proAdvisorBadge } from "../../data/profile";
import { Section, SectionHeading } from "../common/Section";

function Experience() {
  return (
    <Section id="experience" bg="background.alt">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've done the work"
        intro="Five years of keeping systems, data and records right, built on an accountancy degree."
      />
      <Grid container spacing={{ xs: 5, md: 6 }}>
        <Grid item xs={12} md={7}>
          <Stack sx={{ borderLeft: "2px solid", borderColor: "divider", ml: 1 }}>
            {experience.map((job) => (
              <Box key={job.role} sx={{ position: "relative", pl: { xs: 3.5, md: 4.5 }, pb: 5 }}>
                <Box
                  sx={{
                    position: "absolute",
                    left: -9,
                    top: 4,
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    bgcolor: "background.alt",
                    border: "4px solid",
                    borderColor: "primary.main",
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    display: "inline-block",
                    fontWeight: 700,
                    color: "primary.main",
                    bgcolor: "background.paper",
                    px: 1.25,
                    py: 0.25,
                    borderRadius: 999,
                    mb: 1,
                  }}
                >
                  {job.period}
                </Typography>
                <Typography variant="h6" sx={{ lineHeight: 1.3 }}>
                  {job.role}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, fontWeight: 600 }}>
                  {job.company}
                </Typography>
                <Stack spacing={1}>
                  {job.points.map((pt) => (
                    <Stack direction="row" spacing={1.25} key={pt}>
                      <Box sx={{ color: "primary.main", pt: "3px", flexShrink: 0 }}>
                        <FiCheck />
                      </Box>
                      <Typography variant="body2" sx={{ lineHeight: 1.7 }}>
                        {pt}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            ))}
          </Stack>
        </Grid>

        <Grid item xs={12} md={5}>
          <Stack spacing={3} sx={{ position: { md: "sticky" }, top: { md: 96 } }}>
            <Paper elevation={0} sx={{ p: 3.5, bgcolor: "primary.main", color: "#FFFFFF" }}>
              <Typography variant="overline" sx={{ color: "accent.main" }}>
                Education
              </Typography>
              <Typography sx={{ fontFamily: "Fraunces", fontSize: "1.4rem", fontWeight: 600, mt: 0.5 }}>
                {education.degree}
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.75)" }}>
                {education.school} · {education.year}
              </Typography>
            </Paper>
            <Paper elevation={0} sx={{ p: 3.5, border: "1px solid", borderColor: "divider" }}>
              <Stack direction="row" spacing={2} alignItems="flex-start" justifyContent="space-between">
                <Typography variant="overline" sx={{ color: "primary.main" }}>
                  Certifications, training & eligibility
                </Typography>
                <Box
                  component="img"
                  src={proAdvisorBadge.src}
                  alt={proAdvisorBadge.alt}
                  sx={{ width: 72, height: "auto", flexShrink: 0 }}
                />
              </Stack>
              <Stack spacing={1.5} sx={{ mt: 1.5 }}>
                {credentials.map((c) => (
                  <Stack direction="row" spacing={1.25} key={c}>
                    <Box sx={{ color: "accent.main", pt: "3px", flexShrink: 0 }}>
                      <FiAward />
                    </Box>
                    <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                      {c}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Section>
  );
}

export default Experience;
