import { Box, Typography, Stack, Card, CardContent, Grid, Chip } from "@mui/material";
import { FiDollarSign, FiLayers, FiTool, FiTerminal } from "react-icons/fi";
import { skillGroups } from "../../data/profile";
import { Section, SectionHeading } from "../common/Section";

const groupIcons = [FiDollarSign, FiLayers, FiTool, FiTerminal];

function Skills() {
  return (
    <Section id="skills" bg="background.default">
      <SectionHeading
        eyebrow="Skills & tools"
        title="What I work with"
        intro="From the ledger to the code editor."
      />
      <Grid container spacing={3}>
        {skillGroups.map((group, i) => {
          const Icon = groupIcons[i];
          return (
            <Grid item xs={12} sm={6} key={group.title}>
              <Card
                sx={{
                  height: "100%",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": { transform: "translateY(-4px)", boxShadow: "0 18px 40px rgba(19,32,43,0.10)" },
                }}
              >
                <CardContent sx={{ p: 3.5 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "12px",
                        bgcolor: "background.alt",
                        color: "primary.main",
                        display: "grid",
                        placeItems: "center",
                        fontSize: 19,
                      }}
                    >
                      <Icon />
                    </Box>
                    <Typography variant="h6">{group.title}</Typography>
                  </Stack>
                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {group.items.map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        variant="outlined"
                        sx={{ borderColor: "divider", color: "text.primary", bgcolor: "background.default" }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Section>
  );
}

export default Skills;
