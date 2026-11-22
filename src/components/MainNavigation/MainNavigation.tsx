
import { Box, Button, Text } from "grommet";
import { useLocation, useNavigate } from "react-router-dom";

const MainNavigation = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const navigationItems = [
        { label: "Operations", path: "/operations" },
        { label: "Provisioning", path: "/provisioning" },
        { label: "Library", path: "/library" },
        { label: "Infrastructure", path: "/infrastructure" },
        { label: "Backups", path: "/backups" },
        { label: "Tools", path: "/tools" },
        { label: "Administration", path: "/administration" },
    ];

    return (
        <Box
            direction="row"
            background="white"
            pad={{ horizontal: "medium" }}
            border={{ side: "bottom", color: "light-3" }}
            wrap
        >
            {navigationItems.map((item) => {
                const isActive = location.pathname === item.path;

                return (
                    <Button
                        key={item.path}
                        plain
                        hoverIndicator
                        onClick={() => navigate(item.path)}
                    >
                        <Box
                            pad={{ horizontal: "medium", vertical: "medium" }}
                            border={{
                                side: "bottom",
                                size: "medium",
                                color: isActive ? "brand" : "transparent",
                            }}
                        >
                            <Text
                                size="small"
                                weight={isActive ? "bold" : "normal"}
                                color={isActive ? "brand" : "dark-2"}
                            >
                                {item.label}
                            </Text>
                        </Box>
                    </Button>
                );
            })}
        </Box>
    );
};

export default MainNavigation;
