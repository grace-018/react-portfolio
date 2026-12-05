import { TextField, Button, Typography, Stack, Grid, Paper, Box } from "@mui/material";
import { FiLinkedin, FiGithub, FiFileText, FiSend } from "react-icons/fi";
import { links, resumeUrl } from "../../data/profile";
import { Section, SectionHeading } from "../common/Section";

const quickLinks = [
  { icon: FiLinkedin, label: "LinkedIn", href: links.linkedin },
  { icon: FiGithub, label: "GitHub", href: links.github },
  { icon: FiFileText, label: "Resume", href: resumeUrl },
];

const fieldSx = {
  "& .MuiOutlinedInput-root": { borderRadius: "12px", bgcolor: "background.default" },
};

const ContactForm = () => {
  return (
    <Section id="contact" bg="ink.main">
      <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
        <Grid item xs={12} md={5}>
          <SectionHeading
            light
            eyebrow="Contact"
            title="Let's work together"
            intro="Hiring for accounting, operations, admin or web work? Send me a message and I'll get back to you."
          />
          <Stack spacing={1.5}>
            {quickLinks.map(({ icon: Icon, label, href }) => (
              <Box
                key={label}
                component="a"
                href={href}
                target="_blank"
                rel="noreferrer"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  color: "#FFFFFF",
                  textDecoration: "none",
                  fontWeight: 600,
                  width: "fit-content",
                  "&:hover": { color: "accent.main" },
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "12px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Icon />
                </Box>
                {label}
              </Box>
            ))}
          </Stack>
        </Grid>

        <Grid item xs={12} md={7}>
          <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: "24px" }}>
            <form action="https://formspree.io/f/mnqkpnva" method="POST">
              <Stack spacing={2.5}>
                <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
                  <TextField fullWidth type="text" name="name" label="Name" required sx={fieldSx} />
                  <TextField fullWidth type="email" name="email" label="Email" required sx={fieldSx} />
                </Box>
                <TextField fullWidth type="text" name="company" label="Company / role (optional)" sx={fieldSx} />
                <TextField fullWidth name="message" label="Message" multiline rows={5} required sx={fieldSx} />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  endIcon={<FiSend />}
                  sx={{
                    alignSelf: "flex-start",
                    bgcolor: "accent.main",
                    color: "accent.contrastText",
                    "&:hover": { bgcolor: "#C4861A" },
                  }}
                >
                  Send Message
                </Button>
              </Stack>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Section>
  );
};

export default ContactForm;
