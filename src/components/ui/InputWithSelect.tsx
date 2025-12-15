import React, { useState } from "react";
import {
  Box,
  Input,
  InputGroup,
  InputRightElement,
  FormControl,
  FormErrorMessage,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
  Portal,
  InputLeftElement,
} from "@chakra-ui/react";
import { ChevronDownIcon, SearchIcon } from "@chakra-ui/icons";

type Option = {
  value: string;
  label: string;
};

type InputWithSelectProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  selectValue: string;
  selectIcon?: string;
  onSelectChange: (value: string) => void;
  selectOptions: Option[];
  isRequired?: boolean;
  error?: string;
};

const InputWithSelect: React.FC<InputWithSelectProps> = ({
  label,
  placeholder,
  value,
  onChange,
  selectValue,
  selectIcon,
  onSelectChange,
  selectOptions,
  isRequired = false,
  error,
}) => {
  const [search, setSearch] = useState("");

  const filteredOptions = selectOptions.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <FormControl w="full" position="relative" isRequired={isRequired} isInvalid={!!error}>
      <Text
        position="absolute"
        top="1.5rem"
        left="1rem"
        fontSize="1rem"
        fontWeight="medium"
        color="#828282"
        zIndex={1}
        px={1}
      >
        {label}
      </Text>

      <InputGroup>
        <Input
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          px="1.2rem"
          pt="4.5rem"
          pb="2rem"
          borderRadius="2rem"
          color="#000E10"
          fontWeight="semibold"
          fontSize="1.5rem"
          border={error ? "1px solid red" : "1px solid #E0E0E0"}
          _focus={{
            boxShadow: "none",
            borderColor: error ? "red" : "#E0E0E0",
          }}
        />

        <InputRightElement w={{ base: "38%", lg: "28%" }} h="full" top="0">
          <Menu>
            <MenuButton
              as={Button}
              borderRadius="full"
              border={error ? "1px solid red" : "1px solid #E0E0E0"}
              bg="#F7F7F7"
              color="#013941"
              mt="2rem"
              _active={{ bg: "none" }}
              _hover={{ bg: "none" }}
              rightIcon={<ChevronDownIcon boxSize={6} />}
            >
              <Box display="flex" alignItems="center" gap={1}>
                {selectIcon && (
                  <Box as="img" src={selectIcon} alt={selectValue} w="1rem" h="1rem" />
                )}
                <Text fontSize="0.875rem">{selectValue || "Select"}</Text>
              </Box>
            </MenuButton>
            <Portal>
              <MenuList p={2} overflowY="auto">
                <InputGroup mb={2}>
                  <Input
                    placeholder="Search"
                    size="md"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    border="1px solid #E0E0E0"
                    borderRadius="full"
                    _focus={{ boxShadow: "none", borderColor: "#E0E0E0" }}
                    px={2}
                  />
                  <InputLeftElement pointerEvents="none">
                    <SearchIcon color="#828282" />
                  </InputLeftElement>
                </InputGroup>

                {filteredOptions.map((opt) => (
                  <MenuItem
                    key={opt.value}
                    onClick={() => {
                      onSelectChange(opt.label);
                      setSearch("");
                    }}
                    borderRadius="md"
                    _hover={{ bg: "#F5F5F5" }}
                  >
                    {opt.label}
                  </MenuItem>
                ))}
              </MenuList>
            </Portal>
          </Menu>
        </InputRightElement>
      </InputGroup>

      {error && <FormErrorMessage>{error}</FormErrorMessage>}
    </FormControl>
  );
};

export default InputWithSelect;
