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
import { projects, projectFilters } from "../../data/profile";

function ProjectImage({ proj }) {
  if (proj.image) {
    return (
      <CardMedia
        component="img"
        sx={{ height: 200, width: "100%", objectFit: "cover" }}
        image={proj.image}
        alt={proj.name}
      />
    );
  }
  // No screenshot yet: a title panel in the site palette.
  return (
    <Box
      sx={{
        height: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "primary.main",
        backgroundImage: "linear-gradient(135deg, #65451F 0%, #765827 60%, #C8AE7D 100%)",
        color: "#FAF0D7",
        px: 3,
        textAlign: "center",
      }}
    >
      <Typography variant="h5" sx={{ fontFamily: "Merriweather", fontWeight: 700 }}>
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
    <Box
      id="projects"
      display="flex"
      justifyContent="center"
      sx={{
        width: "100%",
        bgcolor: "background.alt",
        paddingTop: { xs: 4, md: 8 },
        paddingBottom: "60px",
      }}
    >
      <Stack spacing={4} sx={{ width: "88%", maxWidth: 1200 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, textAlign: "center" }}>
          Projects
        </Typography>
        <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1}>
          {projectFilters.map((f) => (
            <Chip
              key={f}
              label={f}
              clickable
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              sx={
                filter === f
                  ? { bgcolor: "accent.main", color: "accent.contrastText", "&:hover": { bgcolor: "primary.main" } }
                  : { bgcolor: "background.paper" }
              }
            />
          ))}
        </Stack>
        <Grid container spacing={3} sx={{ "&&": { ml: -3 } }}>
          {shown.map((proj) => (
            <Grid item xs={12} sm={6} md={4} key={proj.id}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
                }}
              >
                <ProjectImage proj={proj} />
                <CardContent sx={{ flex: 1 }}>
                  <Typography gutterBottom variant="h6" sx={{ fontWeight: 600 }}>
                    {proj.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {proj.description}
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={0.75}>
                    {proj.tech.map((t) => (
                      <Chip key={t} label={t} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2 }}>
                  {proj.link && (
                    <Button size="small" component="a" href={proj.link} target="_blank" rel="noreferrer">
                      Live Site
                    </Button>
                  )}
                  {proj.github ? (
                    <Button size="small" component="a" href={proj.github} target="_blank" rel="noreferrer">
                      {proj.github2 ? "Frontend Code" : "Code"}
                    </Button>
                  ) : null /* private repos: website link only */}
                  {proj.github2 && (
                    <Button size="small" component="a" href={proj.github2} target="_blank" rel="noreferrer">
                      Backend Code
                    </Button>
                  )}
                  {proj.onRequest && (
                    <Typography variant="body2" color="text.secondary" sx={{ px: 1 }}>
                      Private project · demo available on request
                    </Typography>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Box>
  );
}

export default Projects;
