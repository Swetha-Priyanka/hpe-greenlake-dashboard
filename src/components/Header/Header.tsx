
import {
  Box,
  Button,
  Text,
  Menu,
  Image,
  ResponsiveContext,
} from "grommet";

import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";

interface HeaderProps {
  onLogout: () => void;
}

function Header({ onLogout }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const size = useContext(ResponsiveContext);

  const isMobile = size === "small";

  const navigationItems = [
    { label: "Home", path: "/" },
    { label: "Solutions", path: "/solutions" },
    { label: "Services", path: "/services" },
    {
      label: "Intelligence",
      path: "/services/intelligence",
    },
    {
      label: "Devices",
      path: "/devices/onboarding",
    },
  ];

  const mobileItems = [
    ...navigationItems.map((item) => ({
      label: item.label,
      onClick: () => navigate(item.path),
    })),
    {
      label: "Logout",
      onClick: onLogout,
    },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <Box
      as="header"
      direction="row"
      align="center"
      background="#1B1B1B"
      width="100%"
      height="72px"
      pad={{ horizontal: "medium" }}
      gap="medium"
      flex={false}
    >
      {/* HPE GreenLake Branding */}
      <Button
        plain
        hoverIndicator
        onClick={() => navigate("/")}
      >
        <Box
          direction="row"
          align="center"
          gap="small"
          flex={false}
        >
          {/* Official GreenLake logo asset */}
         {/* GreenLake Branding */}
          <Box
            width="300px"
            height="60px"
            margin={{ top: "20px", horizontal: "10px", bottom: "10px" }}
            direction="row"
            align="center"
            gap="small"
          >
            <Text color="white" size="large">
              GreenLake
            </Text>

            <Text color="#01A982" size="small" weight="bold">
              by HPE
            </Text>
          </Box>
        </Box>
      </Button>

      {/* Desktop Navigation */}
      
{!isMobile && (
  <Box
    direction="row"
    align="center"
    gap="large"
    pad={{ left: "xlarge" }}
    margin={{ left: "large" }}
    flex="grow"
  >
    {navigationItems.map((item) => {
      const isActive =
        location.pathname === item.path ||
        (item.path !== "/" &&
          location.pathname.startsWith(item.path + "/"));

      return (
        <Box
          key={item.path}
          border={{
            side: "bottom",
            size: "3px",
            color: isActive ? "#01A982" : "transparent",
          }}
          pad={{ vertical: "small", horizontal: "small" }}
        >
          <Button
            plain
            label={item.label}
            size="small"
            color={isActive ? "#01A982" : "white"}
            onClick={() => navigate(item.path)}
          />
        </Box>
      );
    })}
  </Box>
)}


      {/* Right-side Actions */}
      <Box
        direction="row"
        align="center"
        gap="medium"
        flex={false}
      >
        {isMobile ? (
          <Menu
            label={
              <Text color="white" size="small" weight="bold">
                Menu
              </Text>
            }
            items={mobileItems}
            dropBackground="white"
            hoverIndicator
          />
        ) : (
          <Button
            plain
            label="Logout"
            color="white"
            size="small"
            onClick={onLogout}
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
