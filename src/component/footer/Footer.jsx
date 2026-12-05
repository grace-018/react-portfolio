import { Box, Stack, Typography } from "@mui/material";
import { FaGitlab, FaGithub, FaFacebook, FaLinkedin } from "react-icons/fa6";
import { links } from "../../data/profile";

const socials = [
  { icon: FaLinkedin, href: links.linkedin, label: "LinkedIn" },
  { icon: FaGithub, href: links.github, label: "GitHub" },
  { icon: FaGitlab, href: links.gitlab, label: "GitLab" },
  { icon: FaFacebook, href: links.facebook, label: "Facebook" },
];

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        boxSizing: "border-box",
        bgcolor: "ink.main",
        color: "rgba(255,255,255,0.7)",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        px: { xs: 2.5, sm: 4 },
        py: 3.5,
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
        sx={{ maxWidth: 1180, mx: "auto" }}
      >
        <Typography variant="body2">
          © {new Date().getFullYear()} Mary Grace Sio. All rights reserved.
        </Typography>
        <Stack direction="row" spacing={2.5}>
          {socials.map(({ icon: Icon, href, label }) => (
            <Box
              key={label}
              component="a"
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              sx={{ color: "inherit", fontSize: 20, display: "flex", "&:hover": { color: "accent.main" } }}
            >
              <Icon />
            </Box>
          ))}
        </Stack>
      </Stack>
    </Box>
  );
};

export default Footer;
