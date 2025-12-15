import {
  Box,
  Button,
  HStack,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  Portal,
  FormControl,
  FormErrorMessage,
} from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";

type SelectOption = {
  value: string;
  label: string;
  icon?: string;
};

type SelectInputProps = {
  label?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  isRequired?: boolean;
  error?: string;
};

export const SelectInput: React.FC<SelectInputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  options,
  isRequired = false,
  error,
}) => {
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <FormControl isRequired={isRequired} isInvalid={!!error} w="full" position="relative">
      {label && (
        <Text
          fontSize="1rem"
          fontWeight="medium"
          color="#013941"
          mb="1rem"
          textAlign="left"
        >
          {label}
        </Text>
      )}

      <Menu>
        <MenuButton
          as={Button}
          rightIcon={<ChevronDownIcon boxSize={6} />}
          w="full"
          textAlign="left"
          borderRadius="full"
          color="#000E10"
          fontWeight="semibold"
          fontSize="16px"
          bg="transparent"
          border={error ? "1px solid red" : "1px solid #E0E0E0"}
          justifyContent="flex-start"
          _active={{ bg: "none" }}
          _hover={{ bg: "none" }}
          p="2rem 1rem"
        >
          <HStack spacing={2}>
            {selectedOption?.icon && (
              <Box as="img" src={selectedOption.icon} alt={selectedOption.label} w="1.5rem" h="1.5rem" />
            )}
            <Text>{selectedOption?.label || placeholder}</Text>
          </HStack>
        </MenuButton>

        <Portal>
          <MenuList maxW={{ base: "85vw", md: "full" }} overflowY="auto" bg="white" boxShadow="md" borderRadius="md">
            {options.map((option) => (
              <MenuItem
                key={option.value}
                onClick={() => onChange(option.value)}
                _hover={{ bg: "#F5F5F5" }}
                py={5}
              >
                <HStack spacing={2} flexWrap="wrap">
                  {option.icon && (
                    <Box as="img" src={option.icon} alt={option.label} w="1.5rem" h="1.5rem" />
                  )}
                  <Text whiteSpace="normal">{option.label}</Text>
                </HStack>
              </MenuItem>
            ))}
          </MenuList>
        </Portal>
      </Menu>

      {error && <FormErrorMessage>{error}</FormErrorMessage>}
    </FormControl>
  );
};
