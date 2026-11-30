
import { Box} from "grommet";
import type { ReactNode } from "react";
import Footer from "../Footer";

interface PageLayoutProps {
  children: ReactNode;
}

const PageLayout = ({ children }: PageLayoutProps) => {
  return (
    <Box
      direction="column"
      width="100%"
    >
      {/* Header and Page Content */}
      <Box
        direction="column"
        width="100%"
        flex="grow"
      >
        {children}
      </Box>

      {/* Common Footer */}
      <Box width="100%" flex={false}>
        <Footer />
      </Box>
    </Box>
  );
};

export default PageLayout;
