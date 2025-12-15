import {
  FormControl,
  FormLabel,
  Input,
  FormErrorMessage,
} from "@chakra-ui/react";

type TextInputProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  isRequired?: boolean;
  error?: string;
};

export const TextInput = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  isRequired = false,
  error,
}: TextInputProps) => {
  return (
    <FormControl isInvalid={!!error} isRequired={isRequired}>
      {label && (
        <FormLabel fontSize="1rem" fontWeight="500" mb="1rem">
          {label}
        </FormLabel>
      )}

      <Input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        w="full"
        textAlign="left"
        borderRadius="full"
        color="#000E10"
        fontWeight="semibold"
        fontSize="16px"
        bg="transparent"
        border="1px solid #E0E0E0"
        justifyContent="flex-start"
        _focus={{
          boxShadow: "none",
          borderColor: "#E0E0E0",
        }}
        p={"2rem 1rem"}
      />

      {error && <FormErrorMessage>{error}</FormErrorMessage>}
    </FormControl>
  );
};
