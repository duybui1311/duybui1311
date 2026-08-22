import React, { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Container,
  Divider,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const HERO_VIDEO_SRC = "/images/Video Project 2.mp4";

const COLORS = {
  black: "#000000",
  warmBlack: "#1f1f1d",
  charcoal: "#292826",
  offWhite: "#f7f6f5",
  ivory: "#f1eee7",
  beige: "#c8c0ae",
  muted: "#706b64",
  border: "rgba(31, 31, 29, 0.14)",
  green: "#00a63e",
};

const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';
const MAX_WIDTH = "1360px";

const metrics = [
  {
    value: "15,000+",
    label: "qualified buyers",
    body: "Reach serious buyers already searching for established businesses.",
  },
  {
    value: "Higher",
    label: "quality offers",
    body: "Create a more competitive process around a well-positioned opportunity.",
  },
  {
    value: "Faster",
    label: "deal velocity",
    body: "Move from first interest to meaningful conversations with less friction.",
  },
  {
    value: "$0",
    label: "upfront fees",
    body: "Start without the heavy retainer structure associated with traditional banking.",
  },
];

const pressNames = [
  "CNBC",
  "FINANCIAL TIMES",
  "Forbes",
  "TechCrunch",
  "Yahoo!",
  "BUSINESS INSIDER",
];

const processItems = [
  {
    number: "01",
    title: "Expert guidance",
    body: "A focused advisory process keeps the transaction structured and understandable from the start.",
  },
  {
    number: "02",
    title: "Buyer matching",
    body: "Technology helps surface buyers whose interests line up with the company being sold.",
  },
  {
    number: "03",
    title: "Engaged conversations",
    body: "Qualified interest is organized into a workflow that is easier to manage and compare.",
  },
  {
    number: "04",
    title: "Firm offers",
    body: "Momentum is converted into concrete proposals that can be reviewed side by side.",
  },
];

const testimonials = [
    {
        quote:
            "The process felt far more organized than I expected. I always knew what was happening and what came next.",
        name: "Vu Thanh Cong",
        role: "Founder",
    },
    {
        quote:
            "We reached serious buyers without turning the company upside down just to run a sale process.",
        name: "Truong Viet Bach",
        role: "Founder",
    },
    {
        quote:
            "Human guidance combined with a modern workflow made a complicated decision much easier to manage.",
        name: "Tran Nguyen Tung",
        role: "Founder",
    },
    {
        quote:
            "Human guidance combined with a modern workflow made a complicated decision much easier to manage.",
        name: "Bui Cong Duy",
        role: "Founder",
    },
    {
        quote:
            "Human guidance combined with a modern workflow made a complicated decision much easier to manage.",
        name: "Do Dinh Bao Cuong",
        role: "Founder",
    }
];

const industries = [
  ["Home Services", "HVAC · Plumbing · Electrical · Landscaping"],
  ["Business Services", "Professional Services · Facilities · Outsourcing · Staffing"],
  ["Industrials", "Manufacturing · Distribution · Logistics · Specialty Products"],
  ["Healthcare", "Clinical Services · Dental · Home Care · Healthcare Support"],
  ["Consumer", "Retail · Food & Beverage · Consumer Services · Lifestyle"],
];

const faqs = [
  {
    question: "What size businesses is this designed for?",
    answer:
      "The experience is intended for established small and lower-middle-market businesses where a structured sale process can meaningfully improve the outcome.",
  },
  {
    question: "How does the buyer process work?",
    answer:
      "Business information, market context and outreach are brought together so potential buyers can be identified, qualified and managed in one coherent process.",
  },
  {
    question: "Do I need to be ready to sell immediately?",
    answer:
      "No. A business owner can first understand the opportunity, likely buyer interest and potential value before deciding how quickly to proceed.",
  },
  {
    question: "How is confidentiality handled?",
    answer:
      "Sensitive information should be introduced progressively, with deeper detail shared only when the counterparty and stage of the process justify it.",
  },
  {
    question: "What happens after I submit my website?",
    answer:
      "The next step is to understand the business at a high level and determine whether the opportunity fits the process before requesting deeper information.",
  },
];

const containerSx = {
  maxWidth: MAX_WIDTH,
  px: { xs: 2.5, sm: 4, lg: 0 },
};

function HomePage() {
  const [website, setWebsite] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <Box
      component="main"
      sx={{
        bgcolor: COLORS.offWhite,
        color: COLORS.warmBlack,
        fontFamily: SANS,
        overflowX: "hidden",
      }}
    >
      <Box
        component="section"
        sx={{
          minHeight: { xs: "780px", md: "900px" },
          position: "relative",
          display: "flex",
          flexDirection: "column",
          color: "#ffffff",
          bgcolor: COLORS.charcoal,
          isolation: "isolate",
        }}
      >
        {HERO_VIDEO_SRC ? (
          <Box
            component="video"
            src={HERO_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: -3,
            }}
          />
        ) : (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: -3,
              background:
                "linear-gradient(115deg, #3d3b37 0%, #57534d 48%, #363531 100%)",
            }}
          />
        )}

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: -2,
            background:
              "linear-gradient(90deg, rgba(8,8,7,0.78) 0%, rgba(8,8,7,0.58) 45%, rgba(8,8,7,0.42) 100%)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: -1,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.08) 58%, rgba(0,0,0,0.42) 100%)",
          }}
        />

        <Container
          maxWidth={false}
          sx={{
            ...containerSx,
            width: "100%",
            flex: 1,
            pt: { xs: 16, sm: 18, md: 21 },
            pb: { xs: 7, md: 8.5 },
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ maxWidth: "900px" }}>
            <Box
              sx={{
                display: "inline-flex",
                minHeight: 36,
                alignItems: "center",
                px: 2.2,
                borderRadius: 999,
                bgcolor: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.10)",
                backdropFilter: "blur(3px)",
                mb: { xs: 4.5, md: 5.5 },
              }}
            >
              <Typography sx={{ fontSize: 14, color: "rgba(255,255,255,0.94)" }}>
                For businesses with $5M–100M in sales
              </Typography>
            </Box>

            <Typography
              component="h1"
              sx={{
                m: 0,
                maxWidth: "890px",
                fontFamily: SERIF,
                fontSize: { xs: 47, sm: 60, md: 72, lg: 78 },
                lineHeight: 0.98,
                fontWeight: 400,
                letterSpacing: "-0.035em",
              }}
            >
              The Investment Bank
              <Box component="span" sx={{ display: "block", color: COLORS.beige }}>
                for Small Businesses
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: 3.5,
                maxWidth: 690,
                fontSize: { xs: 16, md: 18 },
                lineHeight: 1.55,
                color: "rgba(255,255,255,0.88)",
              }}
            >
              A modern way to sell a business, combining experienced advisory with
              technology that helps identify and engage the right buyers.
            </Typography>

            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4.25, maxWidth: 510 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "stretch",
                  gap: 0.75,
                  p: 0.65,
                  bgcolor: "#ffffff",
                  borderRadius: "6px",
                }}
              >
                <TextField
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                  placeholder="Enter your business website"
                  variant="standard"
                  fullWidth
                  InputProps={{ disableUnderline: true }}
                  inputProps={{ "aria-label": "Business website" }}
                  sx={{
                    flex: 1,
                    "& .MuiInputBase-root": {
                      height: 44,
                      px: 1.6,
                      fontSize: 15,
                      color: COLORS.warmBlack,
                    },
                    "& input::placeholder": {
                      color: "#87817a",
                      opacity: 1,
                    },
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  disableElevation
                  sx={{
                    minWidth: { xs: 124, sm: 145 },
                    px: { xs: 2, sm: 3 },
                    borderRadius: "5px",
                    bgcolor: COLORS.warmBlack,
                    color: "#ffffff",
                    textTransform: "none",
                    fontSize: 14,
                    fontWeight: 600,
                    "&:hover": { bgcolor: "#10100f" },
                  }}
                >
                  Find Buyers
                </Button>
              </Box>
            </Box>

            <Stack direction="row" alignItems="center" spacing={1.1} sx={{ mt: 2.3 }}>
              <Typography sx={{ fontSize: 14, color: "rgba(255,255,255,0.68)" }}>
                Looking to buy?
              </Typography>
              <Link
                href="#buyer-network"
                underline="always"
                color="inherit"
                sx={{ fontSize: 14, fontWeight: 500, textUnderlineOffset: "3px" }}
              >
                Join buyer network
              </Link>
              <Box
                component="span"
                sx={{
                  width: 20,
                  height: 20,
                  display: "grid",
                  placeItems: "center",
                  border: "1px solid rgba(255,255,255,0.42)",
                  borderRadius: "3px",
                  fontSize: 12,
                }}
              >
                ↗
              </Box>
            </Stack>
          </Box>

          <Box sx={{ flex: 1, minHeight: { xs: 75, md: 150 } }} />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
              borderTop: "1px solid rgba(255,255,255,0.28)",
            }}
          >
            {metrics.map((metric, index) => (
              <Box
                key={metric.value}
                sx={{
                  py: 3.2,
                  pr: { sm: 3.5, md: 4 },
                  pl: {
                    xs: 0,
                    sm: index % 2 === 0 ? 0 : 3.5,
                    md: index === 0 ? 0 : 4,
                  },
                  borderRight: {
                    md:
                      index < metrics.length - 1
                        ? "1px solid rgba(255,255,255,0.22)"
                        : "none",
                  },
                  borderBottom: {
                    xs:
                      index < metrics.length - 1
                        ? "1px solid rgba(255,255,255,0.16)"
                        : "none",
                    sm: index < 2 ? "1px solid rgba(255,255,255,0.16)" : "none",
                    md: "none",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: SERIF,
                    fontSize: { xs: 25, md: 28 },
                    lineHeight: 1.1,
                    mb: 0.45,
                  }}
                >
                  {metric.value}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: SERIF,
                    fontSize: { xs: 18, md: 20 },
                    color: COLORS.beige,
                    mb: 1.3,
                  }}
                >
                  {metric.label}
                </Typography>
                <Typography
                  sx={{
                    maxWidth: 250,
                    fontSize: 13.5,
                    lineHeight: 1.55,
                    color: "rgba(255,255,255,0.68)",
                  }}
                >
                  {metric.body}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box sx={{ bgcolor: COLORS.offWhite, borderBottom: `1px solid ${COLORS.border}` }}>
        <Container
          maxWidth={false}
          sx={{
            ...containerSx,
            minHeight: { xs: 155, md: 116 },
            display: "flex",
            alignItems: "center",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "flex-start", md: "center" }}
            spacing={{ xs: 3, md: 6 }}
            sx={{ width: "100%" }}
          >
          </Stack>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, sm: 11, md: 15 }, bgcolor: COLORS.offWhite }}>
        <Container maxWidth={false} sx={containerSx}>
          <Typography
            sx={{
              maxWidth: 820,
              fontFamily: SERIF,
              fontSize: { xs: 43, sm: 55, md: 68 },
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              mb: { xs: 7, md: 10 },
            }}
          >
            Time kills deals.
            <Box component="span" sx={{ display: "block", color: "#918b80" }}>
              We save both.
            </Box>
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: { xs: 3, md: 4 },
            }}
          >
            <Box>
              <Typography
                sx={{
                  mb: 2.3,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: COLORS.muted,
                }}
              >
                THE OLD WAY
              </Typography>

              <Box
                sx={{
                  minHeight: { xs: 390, md: 500 },
                  borderRadius: "10px",
                  bgcolor: "#e7e3da",
                  border: `1px solid ${COLORS.border}`,
                  p: { xs: 3, md: 5 },
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Stack spacing={2.1} sx={{ width: { xs: "100%", md: "78%" }, mt: 2 }}>
                  {[
                    ["Months of preparation", "Long setup before the market sees the opportunity."],
                    ["Fragmented outreach", "Buyer lists, calls and documents sit in separate places."],
                    ["Slow feedback", "Important signals arrive too late to improve the process."],
                    ["Unclear momentum", "Owners struggle to see which conversations matter most."],
                  ].map(([title, body], index) => (
                    <Box key={title}>
                      <Stack direction="row" spacing={1.6} alignItems="flex-start">
                        <Box
                          sx={{
                            mt: "7px",
                            width: 7,
                            height: 7,
                            borderRadius: "50%",
                            bgcolor: "#8e897f",
                            flexShrink: 0,
                          }}
                        />
                        <Box>
                          <Typography sx={{ fontWeight: 600, fontSize: 16 }}>{title}</Typography>
                          <Typography sx={{ mt: 0.5, fontSize: 14, color: COLORS.muted, lineHeight: 1.5 }}>
                            {body}
                          </Typography>
                        </Box>
                      </Stack>
                      {index < 3 && (
                        <Box
                          sx={{
                            ml: "3px",
                            mt: 1.3,
                            height: 24,
                            borderLeft: "1px dashed #9e988e",
                          }}
                        />
                      )}
                    </Box>
                  ))}
                </Stack>
                <Box
                  sx={{
                    mt: "auto",
                    ml: "auto",
                    width: "42%",
                    height: 90,
                    borderTop: "1px solid rgba(31,31,29,0.16)",
                    borderLeft: "1px solid rgba(31,31,29,0.16)",
                    borderRadius: "70% 0 0 0",
                  }}
                />
              </Box>
            </Box>

            <Box>
              <Typography
                sx={{
                  mb: 2.3,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: COLORS.muted,
                }}
              >
                THE MODERN WAY
              </Typography>

              <Box
                sx={{
                  minHeight: { xs: 390, md: 500 },
                  borderRadius: "10px",
                  bgcolor: "#252522",
                  border: "1px solid rgba(255,255,255,0.08)",
                  p: { xs: 2.5, md: 3.5 },
                  color: "#ffffff",
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Box>
                    <Typography sx={{ fontSize: 12, color: "#a5a197" }}>ACTIVE PROCESS</Typography>
                    <Typography sx={{ mt: 0.5, fontSize: 18, fontWeight: 600 }}>Buyer activity</Typography>
                  </Box>
                </Stack>

                <Stack spacing={1.3}>
                  {[
                    ["North River Capital", "Meeting scheduled", "$18.2M"],
                    ["Summit Partners", "NDA signed", "$17.6M"],
                    ["Oak Street Group", "Reviewing materials", "$16.9M"],
                  ].map(([buyer, status, offer]) => (
                    <Box
                      key={buyer}
                      sx={{
                        p: 2,
                        borderRadius: "7px",
                        bgcolor: "#f8f7f3",
                        color: COLORS.warmBlack,
                      }}
                    >
                      <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" gap={1}>
                        <Box>
                          <Typography sx={{ fontWeight: 650, fontSize: 14 }}>{buyer}</Typography>
                          <Typography sx={{ mt: 0.35, fontSize: 12.5, color: COLORS.muted }}>
                            {status}
                          </Typography>
                        </Box>
                        <Typography sx={{ fontWeight: 650, fontSize: 14 }}>{offer}</Typography>
                      </Stack>
                    </Box>
                  ))}
                </Stack>

                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.3, mt: 1.3 }}>
                  {[
                    ["Meetings", "14"],
                    ["Firm offers", "6"],
                  ].map(([label, value]) => (
                    <Box key={label} sx={{ p: 2, borderRadius: "7px", bgcolor: "#343431" }}>
                      <Typography sx={{ fontSize: 11, color: "#aaa69d" }}>{label}</Typography>
                      <Typography sx={{ mt: 0.8, fontFamily: SERIF, fontSize: 28 }}>{value}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, sm: 11, md: 15 }, bgcolor: COLORS.ivory }}>
        <Container maxWidth={false} sx={containerSx}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.78fr 1.22fr" },
              gap: { xs: 7, md: 8 },
              alignItems: "start",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: COLORS.muted,
                  mb: 3,
                }}
              >
                A MODERN APPROACH
              </Typography>
              <Typography
                sx={{
                  fontFamily: SERIF,
                  fontSize: { xs: 43, sm: 54, md: 62 },
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                }}
              >
                Human advice,
                <Box component="span" sx={{ display: "block", color: "#918b80" }}>
                  technology at scale.
                </Box>
              </Typography>
              <Typography sx={{ mt: 3.5, maxWidth: 500, color: COLORS.muted, fontSize: 16, lineHeight: 1.65 }}>
                A strong sale process still needs judgment. Technology should remove friction around that judgment,
                not replace it.
              </Typography>
            </Box>

            <Box
              sx={{
                borderRadius: "10px",
                border: `1px solid ${COLORS.border}`,
                bgcolor: "#faf9f6",
                p: { xs: 2.5, sm: 4, md: 5 },
              }}
            >
              {processItems.map((item, index) => (
                <Box key={item.number}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "64px 1fr",
                      gap: 2.5,
                      py: 3,
                    }}
                  >
                    <Typography sx={{ fontSize: 12, color: "#9b958b", letterSpacing: "0.06em" }}>
                      {item.number}
                    </Typography>
                    <Box>
                      <Typography sx={{ fontFamily: SERIF, fontSize: { xs: 24, md: 28 }, lineHeight: 1.15 }}>
                        {item.title}
                      </Typography>
                      <Typography
                        sx={{ mt: 1.2, color: COLORS.muted, fontSize: 14.5, lineHeight: 1.6, maxWidth: 520 }}
                      >
                        {item.body}
                      </Typography>
                    </Box>
                  </Box>
                  {index < processItems.length - 1 && <Divider sx={{ borderColor: COLORS.border }} />}
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, sm: 11, md: 15 }, bgcolor: COLORS.offWhite }}>
        <Container maxWidth={false} sx={containerSx}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", md: "flex-end" }}
            gap={3}
            sx={{ mb: { xs: 6, md: 8 } }}
          >
            <Typography
              sx={{
                maxWidth: 770,
                fontFamily: SERIF,
                fontSize: { xs: 42, sm: 53, md: 62 },
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
              }}
            >
              Built around the people
              <Box component="span" sx={{ display: "block", color: "#918b80" }}>
                behind the business.
              </Box>
            </Typography>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 2.5,
            }}
          >
            {testimonials.map((testimonial) => (
              <Box
                key={testimonial.name}
                sx={{
                  minHeight: 360,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: "9px",
                  bgcolor: "#fbfaf7",
                  p: { xs: 3.5, md: 4 },
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: SERIF,
                    fontSize: { xs: 25, md: 28 },
                    lineHeight: 1.28,
                    letterSpacing: "-0.015em",
                  }}
                >
                  “{testimonial.quote}”
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1.6} sx={{ mt: "auto", pt: 5 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      bgcolor: "#d4d0c7",
                      display: "grid",
                      placeItems: "center",
                      fontFamily: SERIF,
                      fontSize: 19,
                    }}
                  >
                    {testimonial.name.charAt(0)}
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 650 }}>{testimonial.name}</Typography>
                    <Typography sx={{ fontSize: 12.5, color: COLORS.muted }}>{testimonial.role}</Typography>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, sm: 11, md: 15 }, bgcolor: COLORS.warmBlack }}>
        <Container maxWidth={false} sx={{ ...containerSx, color: "#ffffff" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.68fr 1.32fr" },
              gap: { xs: 7, md: 10 },
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: "#aaa59c",
                  mb: 3,
                }}
              >
                WHO WE SERVE
              </Typography>
              <Typography
                sx={{
                  fontFamily: SERIF,
                  fontSize: { xs: 43, sm: 53, md: 60 },
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                }}
              >
                Sector expertise
                <Box component="span" sx={{ display: "block", color: COLORS.beige }}>
                  meets buyer reach.
                </Box>
              </Typography>
              <Typography sx={{ mt: 3, maxWidth: 390, color: "#aaa59c", lineHeight: 1.65, fontSize: 15 }}>
                Different businesses attract different buyers. The process should reflect those differences instead of
                treating every company the same.
              </Typography>
            </Box>

            <Box>
              <Stack divider={<Divider sx={{ borderColor: "#3a3936" }} />}>
                {industries.map(([title, description], index) => (
                  <Box
                    key={title}
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "48px 1fr", sm: "52px 0.9fr 1.4fr" },
                      gap: 2,
                      py: 2.8,
                      alignItems: "start",
                    }}
                  >
                    <Typography sx={{ color: "#716d66", fontSize: 12 }}>0{index + 1}</Typography>
                    <Typography sx={{ fontFamily: SERIF, fontSize: { xs: 24, md: 27 } }}>{title}</Typography>
                    <Typography
                      sx={{
                        gridColumn: { xs: "2 / 3", sm: "auto" },
                        color: "#aaa59c",
                        fontSize: 14,
                        lineHeight: 1.7,
                      }}
                    >
                      {description}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              <Button
                variant="outlined"
                sx={{
                  mt: 4,
                  px: 3,
                  py: 1.25,
                  borderColor: "rgba(255,255,255,0.32)",
                  color: "#ffffff",
                  borderRadius: "5px",
                  textTransform: "none",
                  "&:hover": { borderColor: "#ffffff", bgcolor: "transparent" },
                }}
              >
                Learn more
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, sm: 11, md: 15 }, bgcolor: COLORS.offWhite }}>
        <Container maxWidth={false} sx={containerSx}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.68fr 1.32fr" },
              gap: { xs: 7, md: 11 },
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontFamily: SERIF,
                  fontSize: { xs: 45, md: 62 },
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                }}
              >
                Frequently
                <Box component="span" sx={{ display: "block", color: "#918b80" }}>
                  asked.
                </Box>
              </Typography>
              <Typography sx={{ mt: 3, maxWidth: 330, color: COLORS.muted, fontSize: 15, lineHeight: 1.65 }}>
                Have a more specific question about the process?
              </Typography>
              <Link
                href="#talk"
                underline="always"
                color="inherit"
                sx={{ display: "inline-block", mt: 2, fontSize: 14, textUnderlineOffset: "4px" }}
              >
                Talk to us ↗
              </Link>
            </Box>

            <Box>
              {faqs.map((item) => (
                <Accordion
                  key={item.question}
                  disableGutters
                  elevation={0}
                  square
                  sx={{
                    bgcolor: "transparent",
                    borderTop: `1px solid ${COLORS.border}`,
                    "&:last-of-type": { borderBottom: `1px solid ${COLORS.border}` },
                    "&:before": { display: "none" },
                  }}
                >
                  <AccordionSummary
                    expandIcon={
                      <Typography component="span" sx={{ fontSize: 24, fontWeight: 300, lineHeight: 1 }}>
                        +
                      </Typography>
                    }
                    sx={{
                      px: 0,
                      minHeight: { xs: 74, md: 84 },
                      "& .MuiAccordionSummary-content": { my: 2.4 },
                    }}
                  >
                    <Typography sx={{ pr: 4, fontFamily: SERIF, fontSize: { xs: 20, md: 23 } }}>
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 0, pt: 0, pb: 3.5 }}>
                    <Typography sx={{ maxWidth: 690, color: COLORS.muted, fontSize: 15, lineHeight: 1.7 }}>
                      {item.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ bgcolor: COLORS.ivory }}>
        <Container maxWidth={false} sx={containerSx}>
          <Box
            sx={{
              minHeight: { xs: 720, md: 560 },
              borderTop: `1px solid ${COLORS.border}`,
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.25fr 0.75fr" },
            }}
          >
            <Box sx={{ py: { xs: 9, md: 12 }, pr: { md: 8 }, display: "flex", alignItems: "center" }}>
              <Box>
                <Typography
                  sx={{
                    maxWidth: 720,
                    fontFamily: SERIF,
                    fontSize: { xs: 47, sm: 58, md: 68 },
                    lineHeight: 1,
                    letterSpacing: "-0.035em",
                  }}
                >
                  Make the next chapter
                  <Box component="span" sx={{ display: "block", color: "#918b80" }}>
                    worth the work.
                  </Box>
                </Typography>
                <Typography sx={{ mt: 3, maxWidth: 560, color: COLORS.muted, fontSize: 16, lineHeight: 1.65 }}>
                  Start with a clearer picture of the opportunity, the market and the buyers who may care about your
                  business.
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  alignItems={{ xs: "stretch", sm: "center" }}
                  spacing={2.5}
                  sx={{ mt: 4 }}
                >
                  <Button
                    variant="contained"
                    disableElevation
                    sx={{
                      px: 3.2,
                      py: 1.4,
                      bgcolor: COLORS.warmBlack,
                      color: "#ffffff",
                      borderRadius: "5px",
                      textTransform: "none",
                      fontWeight: 600,
                      "&:hover": { bgcolor: "#10100f" },
                    }}
                  >
                    Meet an Advisor
                  </Button>
                  <Link href="#buyer-network" color="inherit" underline="always" sx={{ fontSize: 14, textUnderlineOffset: "4px" }}>
                    Find Buyers ↗
                  </Link>
                </Stack>
              </Box>
            </Box>

            <Box
              sx={{
                minHeight: { xs: 360, md: "auto" },
                borderLeft: { md: `1px solid ${COLORS.border}` },
                borderTop: { xs: `1px solid ${COLORS.border}`, md: "none" },
                position: "relative",
                overflow: "hidden",
                bgcolor: "#d7d0c3",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  width: "82%",
                  height: "82%",
                  right: "-18%",
                  bottom: "-18%",
                  borderRadius: "50%",
                  bgcolor: "#b7ad9c",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 28, md: 40 },
                  bottom: { xs: 30, md: 42 },
                  width: { xs: "74%", md: "72%" },
                  bgcolor: "#ffffff",
                  borderRadius: "8px",
                  p: { xs: 2.5, md: 3 },
                  boxShadow: "0 16px 40px rgba(31,31,29,0.10)",
                }}
              >
                <Typography sx={{ fontSize: 11, fontWeight: 700, color: COLORS.green, letterSpacing: "0.1em" }}>
                  COMPLETED
                </Typography>
                <Typography sx={{ mt: 1.3, fontFamily: SERIF, fontSize: { xs: 24, md: 28 }, lineHeight: 1.15 }}>
                  Congratulations.
                </Typography>
                <Typography sx={{ mt: 0.7, fontSize: 14, color: COLORS.muted }}>
                  You’ve sold your business.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box
        component="footer"
        sx={{
          bgcolor: COLORS.offWhite,
          borderTop: `1px solid ${COLORS.border}`,
          py: { xs: 7, md: 9 },
        }}
      >
        <Container maxWidth={false} sx={containerSx}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", md: "2fr repeat(4, 1fr)" },
              gap: { xs: 5, md: 7 },
            }}
          >
            <Box sx={{ gridColumn: { xs: "1 / -1", md: "auto" } }}>
              <Typography sx={{ fontFamily: SERIF, fontSize: 28, letterSpacing: "-0.025em" }}>
                Aragon
              </Typography>
              <Typography sx={{ mt: 2, maxWidth: 280, color: COLORS.muted, fontSize: 13.5, lineHeight: 1.6 }}>
                A modern investment-banking experience for small businesses
              </Typography>
            </Box>

            {[
              ["Services", ["Sell Your Business", "Buyer Network", "Advisory"]],
              ["Tools", ["Valuation", "Comparables", "Resources"]],
              ["Company", ["About", "Careers", "Media"]],
              ["Connect", ["LinkedIn", "Contact", "Privacy"]],
            ].map(([title, links]) => (
              <Box key={title}>
                <Typography sx={{ fontSize: 12, fontWeight: 700, mb: 2 }}>{title}</Typography>
                <Stack spacing={1.3}>
                  {links.map((text) => (
                    <Link key={text} href="#" underline="none" color="inherit" sx={{ fontSize: 13.5, color: COLORS.muted }}>
                      {text}
                    </Link>
                  ))}
                </Stack>
              </Box>
            ))}
          </Box>

          <Divider sx={{ my: 5, borderColor: COLORS.border }} />

          <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" gap={1.5}>
            <Typography sx={{ fontSize: 12.5, color: COLORS.muted }}>
              © 2026 Aragon. All rights reserved.
            </Typography>
            <Stack direction="row" spacing={2.5}>
              <Link href="#" underline="none" color="inherit" sx={{ fontSize: 12.5, color: COLORS.muted }}>
                Terms
              </Link>
              <Link href="#" underline="none" color="inherit" sx={{ fontSize: 12.5, color: COLORS.muted }}>
                Privacy
              </Link>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

export default HomePage;
