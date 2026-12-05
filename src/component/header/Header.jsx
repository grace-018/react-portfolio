import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { Link as ScrollLink } from "react-scroll";
import {
  AppBar,
  Toolbar,
  Typography,
  MenuItem,
  IconButton,
  Stack,
  SwipeableDrawer,
  Button,
  Box,
} from "@mui/material";
import { resumeUrl } from "../../data/profile";

const pages = [
  { to: "about", text: "About" },
  { to: "experience", text: "Experience" },
  { to: "skills", text: "Skills" },
  { to: "projects", text: "Projects" },
  { to: "contact", text: "Contact Me" },
];

function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpenNavMenu = () => setIsDrawerOpen(true);
  const handleCloseNavMenu = () => setIsDrawerOpen(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        width: "100%",
        color: "text.primary",
        bgcolor: scrolled ? "rgba(247,245,240,0.88)" : "background.default",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: "1px solid",
        borderColor: scrolled ? "divider" : "transparent",
        transition: "background-color .2s, border-color .2s",
      }}
    >
      <Toolbar sx={{ maxWidth: 1180, width: "100%", mx: "auto", px: { xs: 2.5, sm: 4 }, minHeight: 72 }}>
        <ScrollLink to="home" smooth={true} duration={500} style={{ cursor: "pointer" }}>
          <Stack direction="row" spacing={1.25} alignItems="center">
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                bgcolor: "primary.main",
                color: "#FFFFFF",
                display: "grid",
                placeItems: "center",
                fontFamily: "Fraunces",
                fontWeight: 600,
                fontSize: "0.95rem",
              }}
            >
              MG
            </Box>
            <Typography sx={{ fontFamily: "Fraunces", fontWeight: 600, fontSize: "1.15rem" }}>
              Mary Grace Sio
            </Typography>
          </Stack>
        </ScrollLink>

        <Box sx={{ flexGrow: 1 }} />

        <Stack direction="row" spacing={3.5} alignItems="center" sx={{ display: { xs: "none", md: "flex" } }}>
          {pages.map((item) => (
            <Typography
              key={item.to}
              variant="body2"
              sx={{
                fontWeight: 600,
                cursor: "pointer",
                color: "text.secondary",
                "&:hover": { color: "primary.main" },
              }}
            >
              <ScrollLink to={item.to} smooth={true} offset={-72}>
                {item.text}
              </ScrollLink>
            </Typography>
          ))}
          <Button variant="contained" component="a" href={resumeUrl} target="_blank" rel="noreferrer" size="small">
            Resume
          </Button>
        </Stack>

        <IconButton
          aria-label="Open menu"
          sx={{ display: { xs: "flex", md: "none" }, color: "text.primary" }}
          onClick={handleOpenNavMenu}
        >
          <HiOutlineMenuAlt3 />
        </IconButton>

        <SwipeableDrawer
          anchor="right"
          open={isDrawerOpen}
          onClose={handleCloseNavMenu}
          onOpen={handleOpenNavMenu}
          PaperProps={{ sx: { width: "70%", maxWidth: 320, pt: 3, borderRadius: 0 } }}
        >
          {pages.map((item) => (
            <MenuItem key={item.to} sx={{ py: 1.5, fontWeight: 600 }}>
              <ScrollLink to={item.to} smooth={true} offset={-72} duration={500} onClick={handleCloseNavMenu}>
                {item.text}
              </ScrollLink>
            </MenuItem>
          ))}
          <MenuItem
            onClick={handleCloseNavMenu}
            component="a"
            href={resumeUrl}
            target="_blank"
            sx={{ py: 1.5, fontWeight: 700, color: "primary.main" }}
          >
            Resume
          </MenuItem>
        </SwipeableDrawer>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
