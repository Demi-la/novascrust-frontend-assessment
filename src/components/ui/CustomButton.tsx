import React from 'react';
import { Button } from '@chakra-ui/react';
import { color } from 'framer-motion';

type CustomButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  fullWidth?: boolean;
};

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  onClick,
  fullWidth = true,
}) => {
  const variants = {
    primary: {
      bg: '#013941',
      color: 'white',
      _hover: { bg: '#072a33' },
    },
    outline: {
      bg: 'transparent',
      color: '#072a33',
      border: '2px solid #072a33',
      _hover: { bg: '#072a33', color: 'white' },
    },
  };

  return (
    <Button
      w={fullWidth ? 'full' : 'auto'}
      size="lg"
      borderRadius="full"
      isLoading={isLoading}
      disabled={disabled}
      onClick={onClick}
      fontWeight="semibold"
      {...variants[variant]}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
