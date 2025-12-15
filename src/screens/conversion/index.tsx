import { Box, Text } from "@chakra-ui/react";
import { PillTabs } from "../../components/ui/Tab";
import { ConversionTab } from "../conversion/ConversionTab";

export const Conversion = () => {
  return (
      <Box marginTop={"2rem"}>
        <PillTabs
          tabs={[
            {
              label: "Crypto to cash",
              content: <ConversionTab />,
            },
            {
              label: "Cash to crypto",
              content: <Text>Coming soon</Text>,
              disabled: true,
            },
            {
              label: "Crypto to fiat loan",
              content: <Text>Coming soon</Text>,
              disabled: true,
            },
          ]}
        />
      </Box>
  );
};
