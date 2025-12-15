import {
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
} from '@chakra-ui/react';
import { ReactNode } from 'react';

type PillTab = {
  label: string;
  content: ReactNode;
  disabled?: boolean;
};

type PillTabsProps = {
  tabs: PillTab[];
  defaultIndex?: number;
  onChange?: (index: number) => void;
};

export const PillTabs = ({
  tabs,
  defaultIndex = 0,
  onChange,
}: PillTabsProps) => {
  return (
    <Tabs
      variant="unstyled"
      defaultIndex={defaultIndex}
      onChange={onChange}
    >
      <TabList
        bg="#F2F2F2"
        p="4px"
        borderRadius="full"
        w="fit-content"
        mx="auto"
      >
        {tabs.map((tab) => (
          <Tab
            key={tab.label}
            px={4}
            py={2}
            borderRadius="full"
            fontSize="14px"
            fontWeight="medium"
            color='#828282'
            isDisabled={tab.disabled}
            _selected={{
              bg: '#013941',
              color: '#F8FEFB',
            }}
            _disabled={{
              opacity: 0.4,
              cursor: 'not-allowed',
            }}
          >
            {tab.label}
          </Tab>
        ))}
      </TabList>

      <TabPanels mt={6}>
        {tabs.map((tab) => (
          <TabPanel key={tab.label} px={0}>
            {tab.content}
          </TabPanel>
        ))}
      </TabPanels>
    </Tabs>
  );
};
