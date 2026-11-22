
import { Box, Button, Heading, Text } from "grommet";

const Hero = () => {
  const scrollToFeatures = () => {
    document.getElementById("platform-features")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <Box
      background={{
        color: "#102D2A",
        image:
          "url(https://images.unsplash.com/photo-1451187580459-43490279c0fa)",
        size: "cover",
        position: "center",
      }}
      height={{ min: "560px" }}
      justify="center"
      pad={{ horizontal: "8%", vertical: "large" }}
    >
      <Box
        background={{ color: "#001D1A", opacity: 0.78 }}
        fill
        justify="center"
        pad={{ horizontal: "large", vertical: "xlarge" }}
      >
        <Box width="large" gap="medium">
          <Text
            color="#5BE3B0"
            weight="bold"
            size="small"
          >
            HPE GREENLAKE PLATFORM
          </Text>

          <Heading
            level={1}
            color="white"
            margin={{ top: "small", bottom: "small" }}
            size="large"
          >
            Accelerate your business with the power of hybrid cloud
          </Heading>

          <Text
            color="#F0F5F3"
            size="large"
          >
            Simplify IT operations, modernize your infrastructure,
            and unlock new possibilities with HPE GreenLake.
          </Text>

          <Box
            direction="row-responsive"
            gap="medium"
            margin={{ top: "medium" }}
          >
            <Button
              primary
              label="Explore the platform"
              color="#01A982"
              onClick={scrollToFeatures}
            />

            <Button
              label="Contact Sales"
              color="white"
              onClick={scrollToContact}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Hero;
