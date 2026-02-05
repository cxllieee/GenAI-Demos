import React from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import { Typography } from './Typography';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
  inputClassName?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  containerClassName = '',
  inputClassName = '',
  ...props
}) => {
  return (
    <View className={`mb-4 ${containerClassName}`}>
      {label && (
        <Typography variant="label" className="mb-1 pl-1">
          {label}
        </Typography>
      )}
      <TextInput
        className={`w-full bg-gray-50 dark:bg-black/20 border-transparent focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-4 py-3 text-sm font-['Lexend_400Regular'] text-slate-900 dark:text-white transition-all ${
          error ? 'border-red-500' : ''
        } ${inputClassName}`}
        placeholderTextColor="#9ca3af"
        {...props}
      />
      {error && (
        <Typography variant="caption" className="text-red-500 mt-1 pl-1">
          {error}
        </Typography>
      )}
    </View>
  );
};
