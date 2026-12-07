
import { useContext } from "react";
import {
  Anchor,
  Box,
  Button,
  Carousel,
  Heading,
  Image,
  ResponsiveContext,
  Text,
} from "grommet";

import {
  Cloud,
  Database,
  Server,
  ShieldSecurity,
} from "grommet-icons";

const privateCloudProducts = [
  {
    name: "HPE Private Cloud PC3000",
    category: "SELF-MANAGED PRIVATE CLOUD",
    description:
      "Simplify virtualization and accelerate deployment with scalable private cloud infrastructure, cloud-like automation, and greater control over costs.",
    image:
      "https://www.hpe.com/content/dam/hpe/shared-publishing/images-norend/screenshots/Private-Cloud-Data-Services-Cloud-Console-dashboard-laptop-1600x1368.png",
    link: "https://www.hpe.com/in/en/products/private-cloud/pc3000.html",
    action: "Explore PC3000",
  },
  {
    name: "HPE Private Cloud AI",
    category: "AI INFRASTRUCTURE",
    description:
      "Build and scale enterprise AI agents with unified control, governance, and observability through an integrated AI platform.",
    image:
      "https://www.hpe.com/content/dam/hpe/shared-publishing/images-norend/0xx/09/09211261-overlays-16-9.jpg",
    link: "https://www.hpe.com/in/en/products/private-cloud/pcai.html",
    action: "Explore Private Cloud AI",
  },
  {
    name: "HPE Private Cloud PC7000",
    category: "FULLY MANAGED PRIVATE CLOUD",
    description:
      "Modernize multi-generation IT with a fully managed private cloud experience for bare metal, virtual machines, and containers.",
    image:
      "https://www.hpe.com/content/dam/hpe/shared-publishing/images-norend/1xx/1006023-overlays-16-9.jpg",
    link: "https://www.hpe.com/in/en/products/private-cloud/pc7000.html",
    action: "Explore PC7000",
  },
  {
    name: "HPE Private Cloud air-gapped",
    category: "SECURE PRIVATE CLOUD",
    description:
      "Support stringent security and compliance requirements with isolated private cloud environments for sensitive workloads.",
    image:
      "https://www.hpe.com/content/dam/hpe/shared-publishing/images-norend/0xx/01/01292580-16-9.jpg",
    link: "https://www.hpe.com/in/en/products/private-cloud.html",
    action: "Explore Private Cloud",
  },
];

const platformBenefits = [
  {
    title: "Streamline IT operations",
    description:
      "Optimize your hybrid environment across compute, storage, networking, private cloud, and edge infrastructure.",
    icon: <Server color="brand" size="xlarge" />,
  },
  {
    title: "Unify and secure data",
    description:
      "Manage and protect your data infrastructure while maintaining control across environments, including sensitive workloads.",
    icon: <ShieldSecurity color="brand" size="xlarge" />,
  },
  {
    title: "Accelerate AI value",
    description:
      "Move AI initiatives from pilot to production with improved visibility, insights, and operational consistency.",
    icon: <Database color="brand" size="xlarge" />,
  },
];

const capabilities = [
  {
    title: "Hybrid Cloud",
    description:
      "Simplify operations across private cloud and hybrid IT environments.",
    icon: <Cloud color="brand" size="large" />,
  },
  {
    title: "Compute",
    description:
      "Modernize infrastructure with scalable enterprise compute solutions.",
    icon: <Server color="brand" size="large" />,
  },
  {
    title: "Data & Storage",
    description:
      "Manage and protect enterprise data with modern storage solutions.",
    icon: <Database color="brand" size="large" />,
  },
  {
    title: "Security",
    description:
      "Maintain control, governance, and security across your IT environment.",
    icon: <ShieldSecurity color="brand" size="large" />,
  },
];

const Overview = () => {
  const size = useContext(ResponsiveContext);
  const isSmall = size === "small";

  return (
    <Box fill="horizontal" gap="xlarge" pad={{ vertical: "medium" }}>
      {/* GreenLake Hero */}
      <Box
        background="dark-1"
        pad={{ horizontal: isSmall ? "medium" : "xlarge", vertical: "xlarge" }}
        gap="medium"
      >
        <Box width="large" gap="medium">
          <Text color="white" size="small" weight="bold">
            HYBRID CLOUD MANAGEMENT
          </Text>

          <Heading
            level={1}
            color="white"
            size={isSmall ? "large" : "xlarge"}
            margin="none"
          >
            HPE GreenLake
          </Heading>

          <Heading
            level={2}
            color="white"
            size={isSmall ? "medium" : "large"}
            margin="none"
          >
            Your hybrid cloud. One unified experience.
          </Heading>

          <Text color="white" size="medium">
            Simplify IT, help reduce costs, and transform faster.
            Run and manage your hybrid landscape, streamline operations,
            unify and secure data, and accelerate AI from pilot to production.
          </Text>

          <Box direction="row" gap="small" wrap>
            <Button
              label="Explore solutions"
              primary
              onClick={() => {
                window.location.href = "/solutions";
              }}
            />

            <Button
              label="Discover HPE GreenLake"
              color="white"
              onClick={() =>
                window.open(
                  "https://www.hpe.com/in/en/greenlake.html",
                  "_blank",
                  "noopener,noreferrer"
                )
              }
            />
          </Box>
        </Box>
      </Box>

      {/* Platform Benefits */}
      <Box
        pad={{ horizontal: isSmall ? "medium" : "large" }}
        gap="medium"
      >
        <Box gap="small" width="large">
          <Text color="brand" size="small" weight="bold">
            ONE UNIFIED PLATFORM
          </Text>

          <Heading level={2} size="large" margin="none">
            Simplify IT. Transform faster.
          </Heading>

          <Text color="text-weak" size="medium">
            A unified, intelligent platform experience to help you
            manage your hybrid environment and achieve more from your IT.
          </Text>
        </Box>

        <Box direction="row" wrap gap="medium">
          {platformBenefits.map((benefit) => (
            <Box
              key={benefit.title}
              flex="grow"
              basis="260px"
              background="background-front"
              border={{ color: "border", size: "1px" }}
              round="small"
              pad="medium"
              gap="medium"
            >
              {benefit.icon}

              <Heading level={3} size="medium" margin="none">
                {benefit.title}
              </Heading>

              <Text size="small" color="text-weak">
                {benefit.description}
              </Text>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Private Cloud Carousel */}
      <Box
        pad={{ horizontal: isSmall ? "medium" : "large" }}
        gap="medium"
      >
        <Box gap="small" width="large">
          <Text color="brand" size="small" weight="bold">
            EXPLORE CLOUD SERVICES
          </Text>

          <Heading level={2} size="large" margin="none">
            HPE Private Cloud solutions
          </Heading>

          <Text color="text-weak" size="small">
            Modernize without compromise. Explore private cloud
            solutions designed for different workloads and
            infrastructure requirements.
          </Text>
        </Box>

        <Box
          border={{ color: "border", size: "1px" }}
          round="small"
          background="background-front"
          pad={isSmall ? "small" : "medium"}
          gap="medium"
        >
          <Carousel
            a11yTitle="HPE Private Cloud product carousel"
            controls="arrows"
            wrap
            height={isSmall ? "large" : "medium"}
          >
            {privateCloudProducts.map((product) => (
              <Box
                key={product.name}
                direction={isSmall ? "column" : "row"}
                align="center"
                gap="medium"
                pad="small"
                height={isSmall ? "large" : "medium"}
                overflow="hidden"
              >
                <Box
                  width={isSmall ? "100%" : "50%"}
                  height={isSmall ? "50%" : "100%"}
                  round="small"
                  overflow="hidden"
                  flex={{ grow: 1, shrink: 1 }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fit="cover"
                    fill
                  />
                </Box>

                <Box
                  flex={{ grow: 1, shrink: 1 }}
                  gap="small"
                  justify="center"
                  width={isSmall ? "100%" : "50%"}
                >
                  <Text color="brand" size="xsmall" weight="bold">
                    {product.category}
                  </Text>

                  <Heading level={3} size="medium" margin="none">
                    {product.name}
                  </Heading>

                  <Text color="text-weak" size="small">
                    {product.description}
                  </Text>

                  <Anchor
                    href={product.link}
                    target="_blank"
                    rel="noreferrer"
                    label={product.action}
                    color="brand"
                  />
                </Box>
              </Box>
            ))}
          </Carousel>
        </Box>
      </Box>

      {/* Capabilities */}
      <Box
        pad={{ horizontal: isSmall ? "medium" : "large" }}
        gap="medium"
      >
        <Box gap="small">
          <Text color="brand" size="small" weight="bold">
            HPE TECHNOLOGY
          </Text>

          <Heading level={2} size="large" margin="none">
            Explore our capabilities
          </Heading>

          <Text color="text-weak" size="small">
            Discover the technologies that help modernize
            your enterprise infrastructure.
          </Text>
        </Box>

        <Box direction="row" wrap gap="medium">
          {capabilities.map((capability) => (
            <Box
              key={capability.title}
              flex="grow"
              basis="220px"
              background="background-front"
              border={{ color: "border", size: "1px" }}
              round="small"
              pad="medium"
              gap="small"
            >
              {capability.icon}

              <Heading level={3} size="medium" margin="none">
                {capability.title}
              </Heading>

              <Text size="small" color="text-weak">
                {capability.description}
              </Text>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Getting Started */}
      <Box
        pad={{ horizontal: isSmall ? "medium" : "large" }}
      >
        <Box
          background="background-back"
          round="small"
          pad="large"
          gap="medium"
        >
          <Box width="large" gap="small">
            <Text color="brand" size="small" weight="bold">
              GET STARTED
            </Text>

            <Heading level={2} size="large" margin="none">
              Take control of your hybrid IT
            </Heading>

            <Text size="small" color="text-weak">
              Explore HPE solutions, discover services, and
              onboard your infrastructure from one place.
            </Text>
          </Box>

          <Box direction="row" gap="small" wrap>
            <Button
              label="Explore HPE solutions"
              primary
              onClick={() => {
                window.location.href = "/solutions";
              }}
            />

            <Button
              label="Device onboarding"
              onClick={() => {
                window.location.href = "/device-onboarding";
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Overview;
