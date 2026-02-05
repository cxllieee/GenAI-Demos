import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  className?: string;
  children: React.ReactNode;
  variant?: 'elevated' | 'outline' | 'flat' | 'dark';
}

export const Card: React.FC<CardProps> = ({
  className = '',
  children,
  variant = 'elevated',
  ...props
}) => {
  let baseStyles = "rounded-2xl p-4";

  switch (variant) {
    case 'elevated':
      baseStyles += " bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800";
      break;
    case 'outline':
      baseStyles += " border border-gray-200 dark:border-zinc-800 bg-transparent";
      break;
    case 'flat':
      baseStyles += " bg-gray-50 dark:bg-zinc-800/50";
      break;
    case 'dark':
      baseStyles += " bg-accent-black text-white";
      break;
  }

  return (
    <View className={`${baseStyles} ${className}`} {...props}>
      {children}
    </View>
  );
};
