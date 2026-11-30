
import { Anchor, Box, Text } from "grommet";

const sections = [
  {
    title: "Company",
    links: [
      "About HPE",
      "Accessibility",
      "Careers",
      "Corporate responsibility",
      "Hewlett Packard Labs",
      "Investor relations",
      "Leadership",
      "Public policy",
      "Ampool India Private Limited",
      "Hewlett Packard Enterprise India Private Limited",
    ],
  },
  {
    title: "Support",
    links: [
      "Operational support services",
      "Product return and recycling",
      "Product support",
      "Software and drivers",
      "Warranty check",
    ],
  },
  {
    title: "Events and news",
    links: [
      "Events",
      "HPE Discover",
      "Local events",
      "Newsroom",
    ],
  },
  {
    title: "Customer resources",
    links: [
      "Contact Us",
      "Digital Trust Center",
      "Education and training",
      "Email signup",
      "Enterprise glossary",
      "Financial services",
      "HPE communities",
      "HPE customer centers",
      "HPE sign in",
    ],
  },
  {
    title: "Partners",
    links: [
      "Certifications",
      "Find a partner",
      "Partner programs",
    ],
  },
];

const Footer = () => {
  return (
    <Box
      width="100%"
      background="#000000"
      pad="0"
      gap="0"
    >
      {/* Top action links */}
      <Box
        direction="row"
        align="center"
        pad={{ horizontal: "32px", vertical: "18px" }}
      >
        <Anchor href="https://www.hpe.com/in/en/home.html"
          label="How to buy" color="#ffffff" size="small" />
        <Anchor href="https://www.hpe.com/in/en/home.html"
          label="Product support" color="#ffffff" size="small" />
        <Anchor href="https://www.hpe.com/in/en/home.html"
          label="Chat with us" color="#ffffff" size="small" />
      </Box>

      <Box border={{ side: "top", color: "#444444" }} />

      {/* Footer columns */}
      <Box
        direction="row"
        justify="between"
        align="start"
        wrap
        gap={{ column: "24px", row: "20px" }}
        pad={{
          horizontal: "32px",
          top: "28px",
          bottom: "30px",
        }}
      >
        {sections.map((section) => (
          <Box
            key={section.title}
            width="18%"
            gap="8px"
          >
            <Text
              color="white"
              weight="bold"
              size="small"
              margin={{ bottom: "5px" }}
            >
              {section.title}
            </Text>

            {section.links.map((link) => (
              <Anchor
                key={link}
                href="https://www.hpe.com/in/en/home.html"
                label={link}
                color="#cccccc"
                size="xsmall"
              />
            ))}
          </Box>
        ))}
      </Box>

      <Box border={{ side: "top", color: "#444444" }} />

      {/* Bottom legal section */}
      <Box
        direction="row"
        justify="between"
        align="center"
        wrap
        gap="12px"
        pad={{
          horizontal: "32px",
          vertical: "18px",
        }}
      >
        <Text color="#cccccc" size="xsmall">
          © Copyright 2026 Hewlett Packard Enterprise Development LP
        </Text>

        <Box direction="row" gap="20px" wrap>
          {["Privacy", "Terms of Use", "Sitemap"].map((item) => (
            <Anchor
              key={item}
              href="https://www.hpe.com/in/en/home.html"
              label={item}
              color="#cccccc"
              size="xsmall"
            />
          ))}

          <Anchor
            href="https://www.hpe.com/in/en/home.html"
            label="India (en)"
            color="#ffffff"
            size="xsmall"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
