import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import { Typography } from './Typography';

interface ButtonProps extends TouchableOpacityProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'black';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  label: string;
  icon?: React.ReactNode;
  className?: string;
  textClassName?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  label,
  icon,
  className = '',
  textClassName = '',
  ...props
}) => {
  let containerStyles = "flex-row items-center justify-center rounded-xl transition-all active:scale-95";
  let textStyles = "font-['Lexend_700Bold']";

  switch (variant) {
    case 'primary':
      containerStyles += " bg-primary shadow-lg shadow-red-600/20";
      textStyles += " text-white";
      break;
    case 'secondary':
      containerStyles += " bg-primary/10 border border-primary/20";
      textStyles += " text-primary";
      break;
    case 'outline':
      containerStyles += " border-2 border-slate-300 dark:border-slate-700 bg-transparent";
      textStyles += " text-slate-500 dark:text-slate-400";
      break;
    case 'ghost':
      containerStyles += " bg-transparent";
      textStyles += " text-primary";
      break;
    case 'black':
      containerStyles += " bg-accent-black";
      textStyles += " text-white";
      break;
  }

  switch (size) {
    case 'sm':
      containerStyles += " px-3 py-1.5";
      textStyles += " text-xs";
      break;
    case 'md':
      containerStyles += " px-5 py-2.5";
      textStyles += " text-sm";
      break;
    case 'lg':
      containerStyles += " px-6 py-3.5";
      textStyles += " text-base";
      break;
    case 'xl':
      containerStyles += " px-8 py-4";
      textStyles += " text-lg";
      break;
  }

  return (
    <TouchableOpacity className={`${containerStyles} ${className}`} {...props}>
      {icon && <View className="mr-2">{icon}</View>}
      <Typography className={`${textStyles} ${textClassName}`}>{label}</Typography>
    </TouchableOpacity>
  );
};
