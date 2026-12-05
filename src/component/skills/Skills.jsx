import { Box, Typography, Stack, Card, CardContent, Grid, Chip } from "@mui/material";
import { skillGroups } from "../../data/profile";

function Skills() {
  return (
    <Box
      id="skills"
      display="flex"
      justifyContent="center"
      sx={{
        width: "100%",
        bgcolor: "background.default",
        paddingTop: { xs: 2, md: 4 },
        paddingBottom: { xs: 6, md: 10 },
      }}
    >
      <Stack spacing={4} sx={{ width: "88%", maxWidth: 1200 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, textAlign: "center" }}>
          Skills & Tools
        </Typography>
        <Grid container spacing={3} sx={{ "&&": { ml: -3 } }}>
          {skillGroups.map((group) => (
            <Grid item xs={12} sm={6} key={group.title}>
              <Card
                sx={{
                  height: "100%",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
                }}
              >
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    {group.title}
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {group.items.map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        sx={{ bgcolor: "background.alt", color: "primary.main" }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Box>
  );
}

export default Skills;
