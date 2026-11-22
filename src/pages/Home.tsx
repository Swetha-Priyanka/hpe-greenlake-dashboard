
import { Box, Button, Heading, Text } from "grommet";

import Header from "../components/Header/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";

const Home = () => {
  return (
    <Box background="white" flex="grow">
      <Header />

      <Hero />

      <Features />

      <Box
        id="contact"
        background="#102D2A"
        pad="xlarge"
        align="center"
        gap="medium"
      >
        <Heading level={2} color="white">
          Ready to transform your IT?
        </Heading>

        <Text color="white">
          Discover how HPE GreenLake can help your organization.
        </Text>

        <Button
          primary
          label="Get in touch"
          color="#01A982"
        />
      </Box>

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

export default Home;
