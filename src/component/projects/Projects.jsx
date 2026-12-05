import { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  Grid,
  Stack,
  Box,
  Chip,
} from "@mui/material";
import { FiArrowUpRight, FiGithub, FiLock } from "react-icons/fi";
import { projects, projectFilters } from "../../data/profile";
import { Section, SectionHeading } from "../common/Section";

function ProjectImage({ proj }) {
  if (proj.image) {
    return (
      <CardMedia
        component="img"
        sx={{ height: 210, width: "100%", objectFit: "cover", objectPosition: "top" }}
        image={proj.image}
        alt={proj.name}
      />
    );
  }
  // No screenshot yet: a title panel in the site palette.
  return (
    <Box
      sx={{
        height: 210,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-end",
        p: 3,
        bgcolor: "primary.main",
        backgroundImage:
          "radial-gradient(circle at 85% 15%, rgba(217,154,41,0.55) 0, rgba(217,154,41,0) 45%), linear-gradient(135deg, #0B3330 0%, #134E4A 100%)",
        color: "#FFFFFF",
      }}
    >
      <Stack direction="row" spacing={0.75} alignItems="center" sx={{ color: "accent.main", mb: 1 }}>
        <FiLock size={14} />
        <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: "0.08em" }}>
          CASE STUDY
        </Typography>
      </Stack>
      <Typography sx={{ fontFamily: "Fraunces", fontWeight: 600, fontSize: "1.6rem", lineHeight: 1.15 }}>
        {proj.name}
      </Typography>
    </Box>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const shown =
    filter === "All" ? projects : projects.filter((p) => p.tracks.includes(filter));

  return (
    <Section id="projects" bg="background.alt">
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "flex-end" }}
        sx={{ mb: { xs: 1, md: 0 } }}
      >
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          intro="Business tools first, then the apps and games I build to keep learning."
        />
        <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: { xs: 4, md: 7 } }}>
          {projectFilters.map((f) => (
            <Chip
              key={f}
              label={f}
              clickable
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              sx={
                filter === f
                  ? { bgcolor: "primary.main", color: "#FFFFFF", "&:hover": { bgcolor: "primary.dark" } }
                  : { bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }
              }
            />
          ))}
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        {shown.map((proj) => (
          <Grid item xs={12} sm={6} md={4} key={proj.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                "&:hover": { transform: "translateY(-4px)", boxShadow: "0 18px 40px rgba(19,32,43,0.14)" },
              }}
            >
              <ProjectImage proj={proj} />
              <CardContent sx={{ flex: 1, p: 3 }}>
                <Typography variant="caption" sx={{ color: "primary.main", fontWeight: 700, letterSpacing: "0.06em" }}>
                  {proj.tracks.join(" · ").toUpperCase()}
                </Typography>
                <Typography variant="h6" sx={{ mt: 0.5, mb: 1 }}>
                  {proj.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
                  {proj.description}
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={0.75}>
                  {proj.tech.map((t) => (
                    <Chip key={t} label={t} size="small" sx={{ bgcolor: "background.alt", color: "primary.main" }} />
                  ))}
                </Stack>
              </CardContent>
              <CardActions sx={{ px: 3, pb: 3, pt: 0, flexWrap: "wrap", gap: 1 }}>
                {proj.link && (
                  <Button size="small" variant="contained" endIcon={<FiArrowUpRight />} component="a" href={proj.link} target="_blank" rel="noreferrer">
                    Live Site
                  </Button>
                )}
                {proj.github ? (
                  <Button size="small" variant="outlined" startIcon={<FiGithub />} component="a" href={proj.github} target="_blank" rel="noreferrer" sx={{ ml: "0 !important" }}>
                    {proj.github2 ? "Frontend" : "Code"}
                  </Button>
                ) : null /* private repos: website link only */}
                {proj.github2 && (
                  <Button size="small" variant="outlined" startIcon={<FiGithub />} component="a" href={proj.github2} target="_blank" rel="noreferrer" sx={{ ml: "0 !important" }}>
                    Backend
                  </Button>
                )}
                {proj.onRequest && (
                  <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 600 }}>
                    Private project · demo available on request
                  </Typography>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Section>
  );
}

export default Projects;
