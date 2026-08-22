import React, { useState } from "react";
import {
    Box,
    Button,
    Collapse,
    Link,
    Stack,
    Typography,
} from "@mui/material";

const LOGO_SRC = "/images/1080 x 1080 px Logo 4.png";

const colors = {
    black: "#000000",
    warmBlack: "#1f1f1d",
    offWhite: "#f7f6f5",
    green: "#00a63e",
    navBackground: "rgba(247, 246, 245, 0.20)",
    navBorder: "rgba(255, 255, 255, 0.20)",
    activeBackground: "rgba(255, 255, 255, 0.34)",
    dropdownBorder: "rgba(31, 31, 29, 0.10)",
    muted: "#706d68",
};

const navItems = [
    {
        label: "Services",
        items: [
            {
                title: "Sell Your Business",
                description: "A modern process for selling your company",
                icon: "↗",
            },
            {
                title: "Buyer Network",
                description: "Reach qualified strategic and financial buyers",
                icon: "◎",
            },
            {
                title: "Advisory",
                description: "Work with experienced transaction advisors",
                icon: "◇",
            },
        ],
    },
    {
        label: "Industries",
        items: [
            {
                title: "Home Services",
                description: "HVAC, plumbing, electrical and field services",
                icon: "⌂",
            },
            {
                title: "Business Services",
                description: "Professional and outsourced services",
                icon: "□",
            },
            {
                title: "Industrials",
                description: "Manufacturing, distribution and logistics",
                icon: "△",
            },
        ],
    },
    {
        label: "Tools",
        items: [
            {
                title: "Find Buyers",
                description: "Find the right buyer for your business",
                icon: "♙",
            },
            {
                title: "Valuation Calculator",
                description: "Get an accurate valuation for your business",
                icon: "▦",
            },
            {
                title: "Market Comps",
                description: "See what competitors are selling for",
                icon: "⌕",
            },
        ],
    },
    {
        label: "Company",
        items: [
            {
                title: "About",
                description: "Learn more about our approach",
                icon: "○",
            },
            {
                title: "Careers",
                description: "Build the future of modern investment banking",
                icon: "+",
            },
            {
                title: "Contact",
                description: "Speak with our team",
                icon: "↗",
            },
        ],
    },
    {
        label: "Media",
        items: [
            {
                title: "Insights",
                description: "Market perspectives and transaction insights",
                icon: "◇",
            },
            {
                title: "Press",
                description: "News and company announcements",
                icon: "□",
            },
            {
                title: "Resources",
                description: "Guides for business owners and buyers",
                icon: "≡",
            },
        ],
    },
];

function Navbar() {
    const [activeMenu, setActiveMenu] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const openDesktopMenu = (label) => {
        setActiveMenu(label);
    };
    const closeDesktopMenu = () => {
        setActiveMenu(null);
    };
    const toggleMobileMenu = () => {
        setMobileOpen((current) => !current);
    };
    return (
        <Box
            component="header"
            sx={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                width: "100%",
                zIndex: 1500,
            }}
        >
            <Box
                sx={{
                    position: "relative",
                    height: 80,
                    bgcolor: colors.navBackground,
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    borderBottom: `1px solid ${colors.navBorder}`,
                }}
            >
                <Box
                    sx={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                    }}
                >
                    <Link
                        href="/"
                        underline="none"
                        sx={{
                            position: "absolute",
                            left: { xs: 10, sm: 16, md: 20 },
                            top: "50%",
                            transform: "translateY(-50%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            zIndex: 2,
                        }}
                    >
                        <Box
                            component="img"
                            src={LOGO_SRC}
                            alt="Aragon"
                            sx={{
                                width: { xs: 66, sm: 76, md: 86 },
                                height: { xs: 66, sm: 76, md: 86 },
                                objectFit: "contain",
                                display: "block",
                            }}
                        />
                    </Link>

                    <Stack
                        component="nav"
                        direction="row"
                        alignItems="center"
                        justifyContent="center"
                        spacing={{ lg: 2.2, xl: 3.2 }}
                        sx={{
                            position: "absolute",
                            left: "50%",
                            top: 0,
                            height: "100%",
                            transform: "translateX(-50%)",
                            display: { xs: "none", lg: "flex" },
                            zIndex: 3,
                        }}
                    >
                        {navItems.map((navItem) => {
                            const isActive = activeMenu === navItem.label;

                            return (
                                <Box
                                    key={navItem.label}
                                    onMouseEnter={() => openDesktopMenu(navItem.label)}
                                    onMouseLeave={closeDesktopMenu}
                                    sx={{
                                        position: "relative",
                                        height: "100%",
                                        display: "flex",
                                        alignItems: "center",
                                    }}
                                >
                                    <Button
                                        disableRipple
                                        sx={{
                                            minWidth: 0,
                                            height: 44,
                                            px: { lg: 1.8, xl: 2.2 },
                                            borderRadius: "8px",
                                            bgcolor: isActive
                                                ? colors.activeBackground
                                                : "transparent",
                                            color: colors.warmBlack,
                                            textTransform: "none",
                                            fontSize: { lg: 15, xl: 15.5 },
                                            fontWeight: 600,
                                            lineHeight: 1,
                                            whiteSpace: "nowrap",
                                            transition:
                                                "background-color 140ms ease, color 140ms ease",
                                            "&:hover": {
                                                bgcolor: colors.activeBackground,
                                            },
                                        }}
                                    >
                                        {navItem.label}

                                        <Box
                                            component="span"
                                            sx={{
                                                ml: 0.9,
                                                fontSize: 12,
                                                lineHeight: 1,
                                                color: colors.warmBlack,
                                                transform: isActive
                                                    ? "rotate(180deg)"
                                                    : "rotate(0deg)",
                                                transition: "transform 140ms ease",
                                            }}
                                        >
                                            ⌄
                                        </Box>
                                    </Button>

                                    {isActive && (
                                        <Box
                                            sx={{
                                                position: "absolute",
                                                top: "100%",
                                                left: "50%",
                                                transform: "translateX(-50%)",
                                                width: 390,
                                                pt: 1.2,
                                                zIndex: 20,
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    bgcolor: "#ffffff",
                                                    border: `1px solid ${colors.dropdownBorder}`,
                                                    borderRadius: "8px",
                                                    boxShadow:
                                                        "0 14px 35px rgba(0, 0, 0, 0.16)",
                                                    py: 1.1,
                                                    overflow: "hidden",
                                                }}
                                            >
                                                {navItem.items.map((item) => (
                                                    <Link
                                                        key={item.title}
                                                        href="#"
                                                        underline="none"
                                                        color="inherit"
                                                        sx={{
                                                            display: "block",
                                                        }}
                                                    >
                                                        <Stack
                                                            direction="row"
                                                            spacing={1.8}
                                                            sx={{
                                                                px: 2.4,
                                                                py: 1.45,
                                                                transition:
                                                                    "background-color 120ms ease",
                                                                "&:hover": {
                                                                    bgcolor: "#f3f1ec",
                                                                },
                                                            }}
                                                        >
                                                            <Box
                                                                sx={{
                                                                    width: 20,
                                                                    height: 20,
                                                                    flexShrink: 0,
                                                                    display: "grid",
                                                                    placeItems: "center",
                                                                    mt: "1px",
                                                                    color: colors.warmBlack,
                                                                    fontSize: 16,
                                                                }}
                                                            >
                                                                {item.icon}
                                                            </Box>

                                                            <Box>
                                                                <Typography
                                                                    sx={{
                                                                        fontSize: 15.5,
                                                                        fontWeight: 500,
                                                                        lineHeight: 1.3,
                                                                        color: colors.warmBlack,
                                                                    }}
                                                                >
                                                                    {item.title}
                                                                </Typography>

                                                                <Typography
                                                                    sx={{
                                                                        mt: 0.7,
                                                                        fontSize: 13.5,
                                                                        lineHeight: 1.45,
                                                                        color: colors.muted,
                                                                    }}
                                                                >
                                                                    {item.description}
                                                                </Typography>
                                                            </Box>
                                                        </Stack>
                                                    </Link>
                                                ))}
                                            </Box>
                                        </Box>
                                    )}
                                </Box>
                            );
                        })}
                    </Stack>

                    <Button
                        href="#get-started"
                        variant="contained"
                        disableElevation
                        sx={{
                            position: "absolute",
                            right: { sm: 20, md: 28, lg: 36 },
                            top: "50%",
                            transform: "translateY(-50%)",
                            display: { xs: "none", sm: "inline-flex" },
                            minWidth: 132,
                            height: 42,
                            px: 3,
                            bgcolor: colors.offWhite,
                            color: colors.warmBlack,
                            borderRadius: "6px",
                            border: "1px solid rgba(31, 31, 29, 0.10)",
                            textTransform: "none",
                            fontSize: 14.5,
                            fontWeight: 700,
                            "&:hover": {
                                bgcolor: "#ffffff",
                            },
                        }}
                    >
                        Get Started
                    </Button>

                    <Button
                        onClick={toggleMobileMenu}
                        aria-label="Toggle navigation"
                        aria-expanded={mobileOpen}
                        disableRipple
                        sx={{
                            position: "absolute",
                            right: 16,
                            top: "50%",
                            transform: "translateY(-50%)",
                            display: { xs: "flex", lg: "none" },
                            minWidth: 44,
                            width: 44,
                            height: 44,
                            p: 0,
                            borderRadius: "6px",
                            color: colors.warmBlack,
                            bgcolor: "rgba(255,255,255,0.46)",
                            flexDirection: "column",
                            justifyContent: "center",
                            gap: "5px",
                        }}
                    >
                        <Box
                            component="span"
                            sx={{
                                width: 18,
                                height: "1.5px",
                                bgcolor: "currentColor",
                                transform: mobileOpen
                                    ? "translateY(6.5px) rotate(45deg)"
                                    : "none",
                                transition: "transform 150ms ease",
                            }}
                        />

                        <Box
                            component="span"
                            sx={{
                                width: 18,
                                height: "1.5px",
                                bgcolor: "currentColor",
                                opacity: mobileOpen ? 0 : 1,
                                transition: "opacity 150ms ease",
                            }}
                        />

                        <Box
                            component="span"
                            sx={{
                                width: 18,
                                height: "1.5px",
                                bgcolor: "currentColor",
                                transform: mobileOpen
                                    ? "translateY(-6.5px) rotate(-45deg)"
                                    : "none",
                                transition: "transform 150ms ease",
                            }}
                        />
                    </Button>
                </Box>
            </Box>

            <Collapse in={mobileOpen} timeout={180}>
                <Box
                    sx={{
                        display: { xs: "block", lg: "none" },
                        bgcolor: "rgba(247,246,245,0.94)",
                        backdropFilter: "blur(16px)",
                        WebkitBackdropFilter: "blur(16px)",
                        borderBottom: "1px solid rgba(31,31,29,0.10)",
                        color: colors.warmBlack,
                    }}
                >
                    <Stack sx={{ px: 2.5, py: 2 }}>
                        {navItems.map((navItem) => (
                            <Box
                                key={navItem.label}
                                sx={{
                                    py: 1.6,
                                    borderBottom:
                                        "1px solid rgba(31,31,29,0.10)",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily:
                                            '"Georgia", "Times New Roman", serif',
                                        fontSize: 21,
                                    }}
                                >
                                    {navItem.label}
                                </Typography>

                                <Stack
                                    direction="row"
                                    useFlexGap
                                    flexWrap="wrap"
                                    gap={1.5}
                                    sx={{ mt: 1 }}
                                >
                                    {navItem.items.map((item) => (
                                        <Link
                                            key={item.title}
                                            href="#"
                                            underline="none"
                                            sx={{
                                                color: colors.muted,
                                                fontSize: 13,
                                            }}
                                        >
                                            {item.title}
                                        </Link>
                                    ))}
                                </Stack>
                            </Box>
                        ))}
                    </Stack>
                </Box>
            </Collapse>
        </Box>
    );
}

export default Navbar;