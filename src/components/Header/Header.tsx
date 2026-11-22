
import {
  Box,
  Button,
  Text,
  Menu,
  ResponsiveContext,
} from "grommet";

import { useContext } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const size = useContext(ResponsiveContext);
  const isMobile = size === "small";

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const products = [
    { label: "GreenLake Cloud", onClick: () => scrollToSection("platform-features") },
    { label: "Compute", onClick: () => scrollToSection("platform-features") },
    { label: "Storage", onClick: () => scrollToSection("platform-features") },
    { label: "Networking", onClick: () => scrollToSection("platform-features") },
  ];

  const solutions = [
    { label: "All Solutions", onClick: () => navigate("/solutions") },
    { label: "Hybrid Cloud", onClick: () => navigate("/solutions") },
    { label: "Artificial Intelligence", onClick: () => navigate("/solutions") },
    { label: "Data Management", onClick: () => navigate("/solutions") },
    { label: "IT Operations", onClick: () => navigate("/solutions") },
  ];

const services = [
  {
    label: "Consulting Services",
    onClick: () => navigate("/services"),
  },
  {
    label: "Professional Services",
    onClick: () => navigate("/services"),
  },
  {
    label: "Support Services",
    onClick: () => navigate("/services"),
  },
];

  const resources = [
    { label: "Customer Stories", onClick: () => scrollToSection("customer-stories") },
    { label: "Documentation", onClick: () => scrollToSection("contact") },
    { label: "Resources and Insights", onClick: () => scrollToSection("contact") },
  ];

  const menuLabel = (label: string) => (
    <Text color="white" size="small" weight="bold">
      {label}
    </Text>
  );

  return (
    <Box
      background="#1B1B1B"
      pad={{ horizontal: "medium", vertical: "small" }}
      direction="row"
      align="center"
      justify="between"
      wrap
      gap="small"
    >
      {/* Clickable Logo */}
      <Button
        plain
        onClick={() => navigate("/")}
        hoverIndicator
        label={
          <Box direction="row" align="center" gap="small">
            <Text color="#01A982" size="medium" weight="bold">
              HPE
            </Text>

            <Text color="white" size="small" weight="bold">
              GreenLake
            </Text>
          </Box>
        }
      />

      {/* Desktop Menus */}
      {!isMobile && (
        <Box direction="row" align="center" gap="medium">
          <Menu
            label={menuLabel("Products")}
            items={products}
            dropBackground="white"
            hoverIndicator
          />

          <Menu
            label={menuLabel("Solutions")}
            items={solutions}
            dropBackground="white"
            hoverIndicator
          />

          <Menu
            label={menuLabel("Services")}
            items={services}
            dropBackground="white"
            hoverIndicator
          />

          <Menu
            label={menuLabel("Resources")}
            items={resources}
            dropBackground="white"
            hoverIndicator
          />
        </Box>
      )}

      {/* Header Actions */}
      <Box direction="row" align="center" gap="small">
        {!isMobile && (
          <Button
            plain
            label="Login"
            color="white"
            onClick={() => console.log("Login selected")}
          />
        )}

        {isMobile && (
          <Menu
            label={menuLabel("Menu")}
            items={[
              ...products,
              ...solutions,
              ...services,
              ...resources,
            ]}
            dropBackground="white"
            hoverIndicator
          />
        )}

        <Button
          label="Contact Sales"
          primary
          size="small"
          onClick={() => scrollToSection("contact")}
        />
      </Box>
    </Box>
  );
}

export default Header;
