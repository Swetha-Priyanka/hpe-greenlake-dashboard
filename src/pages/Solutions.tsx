
import {
  Box,
  Heading,
  Text,
  Button,
} from "grommet";

import Header from "../components/Header/Header";

const solutions = [
  {
    number: "01",
    title: "Hybrid Cloud",
    description:
      "Connect and manage public cloud, private cloud, and on-premises infrastructure through one platform.",
    category: "CLOUD COMPUTING",
  },
  {
    number: "02",
    title: "AI and Analytics",
    description:
      "Use intelligent insights and analytics to improve IT operations and business decisions.",
    category: "AI & ANALYTICS",
  },
  {
    number: "03",
    title: "Infrastructure Management",
    description:
      "Monitor, manage, and optimize your IT infrastructure from a centralized platform.",
    category: "IT MANAGEMENT",
  },
  {
    number: "04",
    title: "Security and Governance",
    description:
      "Protect enterprise workloads with improved security, visibility, and governance.",
    category: "SECURITY",
  },
];

const Solutions = () => {
  return (
    <Box background="white" flex="grow">
      <Header />

      {/* Page Banner */}
      <Box
        background="#102D2A"
        pad={{ horizontal: "large", vertical: "xlarge" }}
        gap="medium"
      >
        <Text color="#5BE3B0" weight="bold">
          HPE GREENLAKE
        </Text>

        <Heading level={1} color="white" margin="none">
          Our Solutions
        </Heading>

        <Text color="#E0EBE7" size="large">
          Discover technology solutions designed to
          simplify IT, accelerate innovation, and
          transform your business.
        </Text>
      </Box>

      {/* Solutions Cards */}
      <Box
        pad={{ horizontal: "large", vertical: "xlarge" }}
        gap="large"
      >
        <Box gap="small">
          <Heading level={2} margin="none">
            Explore our solutions
          </Heading>

          <Text color="#666666">
            Find the right technology for your business needs.
          </Text>
        </Box>

        <Box
          direction="row-responsive"
          wrap
          gap="medium"
        >
          {solutions.map((solution) => (
            <Box
              key={solution.number}
              flex="grow"
              basis="medium"
              background="#F3F7F5"
              pad="large"
              round="medium"
              gap="medium"
              elevation="small"
            >
              <Heading
                level={2}
                color="#01A982"
                margin="none"
              >
                {solution.number}
              </Heading>

              <Text
                color="#008568"
                weight="bold"
                size="small"
              >
                {solution.category}
              </Text>

              <Heading level={3} margin="none">
                {solution.title}
              </Heading>

              <Text color="#555555">
                {solution.description}
              </Text>

              <Button
                label="Learn more"
                plain
                color="#008568"
                alignSelf="start"
                onClick={() =>
                  console.log(`Selected ${solution.title}`)
                }
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Footer */}
      <Box
        background="#071D1A"
        pad="medium"
        align="center"
      >
        <Text color="white" size="small">
          © 2026 HPE GreenLake Demo
        </Text>
      </Box>
    </Box>
  );
};

export default Solutions;
