import { Box, Text } from "@chakra-ui/react";
import { useState } from "react";
import { TextInput } from "../components/ui/TextInput";
import CustomButton from "../components/ui/CustomButton";
import { Link } from "react-router-dom";
import { ArrowBackIcon } from "@chakra-ui/icons"; 
import { walletOptions } from "../components/data";
import { SelectInput } from "../components/ui/SelectInput";

export const RecipientDetails = () => {
  const [bank, setBank] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [touched, setTouched] = useState(false);
  
  const handleNext = () => {
  setTouched(true);
  if (!bank || !accountNumber || !accountName) return;
  alert("Payment sent successfully");
};
  return (
    <Box maxW={{ base: "90%", md: "70%", lg: "42%" }} mx="auto" display="flex" flexDirection="column" gap='1.5rem'>
        <Box position="relative" my="2rem">
      <Link to="/">
        <ArrowBackIcon 
          w={6} 
          h={6} 
          color="#013941" 
          cursor="pointer"
              position="absolute"
       
        />
      </Link>
        <Text color="#013941" fontWeight="medium" fontSize="1.25rem" textAlign="center"> 
        Recipient details
        </Text>
        </Box>
      <SelectInput
        label="Bank"
        placeholder="Select an option"
        value={bank}
        onChange={setBank}
        options={walletOptions}
        error={touched && !bank ? "Bank is required" : undefined}
      />
      <TextInput
        label="Account number"
        placeholder="Account number"
        value={accountNumber}
        onChange={setAccountNumber}
        error={touched && !accountNumber ? "Account number is required" : undefined}
      />
       <TextInput
        label="Account name"
        placeholder="Account name"
        value={accountName}
        onChange={setAccountName}
        error={touched && !accountName ? "Account name is required" : undefined}
      />
       <Box mt="4rem">
       <CustomButton variant="primary" onClick={handleNext}>Next</CustomButton>
       </Box>
    </Box>
  );
};
