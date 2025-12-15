import { Box } from "@chakra-ui/react";
import { useState } from "react";
import InputWithSelect from "../../components/ui/InputWithSelect";
import CustomButton from "../../components/ui/CustomButton";
import { useNavigate } from "react-router-dom";
import { currency, walletOptions } from "../../components/data";
import { SelectInput } from "../../components/ui/SelectInput";


export const ConversionTab = () => {
  const [amountPay, setAmountPay] = useState("");
  const [amountReceive, setAmountReceive] = useState("");
  const [fromCurrency, setFromCurrency] = useState("");
  const [toCurrency, setToCurrency] = useState("");
  const [fromIcon, setFromIcon] = useState("");
  const [toIcon, setToIcon] = useState("");
  const [payFrom, setPayFrom] = useState("");
  const [payTo, setPayTo] = useState("");
  const [touched, setTouched] = useState(false);

  const handlePairChange = (pairValue: string) => {
    const option = currency.find((opt) => opt.value === pairValue);
    if (option) {
      const [from, to] = pairValue.split(" - ");

      setFromCurrency(from);
      setToCurrency(to);

      setFromIcon(option.fromIcon);
      setToIcon(option.toIcon);
    }
  };

  const pairOptionsForSelect = currency.map((data) => ({
    label: data.label,
    value: data.value,
  }));

  const availableToCurrencies = Array.from(
    new Set(currency.map((data) => data.value.split(" - ")[1]))
  ).map((currency) => ({
    label: currency,
    value: currency,
  }));
  const navigate = useNavigate();

  const handleNext = () => {
    setTouched(true);
    if (!amountPay || !payFrom || !payTo) return;
    navigate("/recipient-details");
  };

  return (
    <Box>
      <Box
        maxW={{ base: "90%", md: "70%", lg: "42%" }}
        mx="auto"
        display="flex"
        flexDirection="column"
        gap="1.5rem"
      >
        <InputWithSelect
          label="You pay"
          value={amountPay}
          onChange={setAmountPay}
          selectValue={fromCurrency}
          selectIcon={fromIcon}
          onSelectChange={handlePairChange}
          selectOptions={pairOptionsForSelect}
          error={
            touched && !amountPay
              ? "Amount and currency type is required"
              : undefined
          }
        />
        <InputWithSelect
          label="You receive"
          value={amountReceive}
          onChange={setAmountReceive}
          selectValue={toCurrency}
          selectIcon={toIcon}
          onSelectChange={setToCurrency}
          selectOptions={availableToCurrencies}
        />
        <SelectInput
          label="Pay from"
          placeholder="Select an option"
          value={payFrom}
          onChange={setPayFrom}
          options={walletOptions}
          error={touched && !payFrom ? "Select a wallet" : undefined}
        />
        <SelectInput
          label="Pay to"
          placeholder="Select an option"
          value={payTo}
          onChange={setPayTo}
          options={walletOptions}
          error={touched && !payTo ? "Select a wallet" : undefined}
        />
        <CustomButton variant="primary" onClick={handleNext}>
          Convert now
        </CustomButton>
      </Box>
    </Box>
  );
};
