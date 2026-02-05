import React from 'react';
import { Text, TextProps } from 'react-native';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'label';
  className?: string;
  children: React.ReactNode;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  className = '',
  children,
  style,
  ...props
}) => {
  let baseStyles = "font-['Lexend_400Regular'] text-slate-900 dark:text-white";

  switch (variant) {
    case 'h1':
      baseStyles = "font-['Lexend_700Bold'] text-3xl leading-tight tracking-tight";
      break;
    case 'h2':
      baseStyles = "font-['Lexend_700Bold'] text-2xl leading-tight";
      break;
    case 'h3':
      baseStyles = "font-['Lexend_700Bold'] text-lg leading-tight";
      break;
    case 'h4':
      baseStyles = "font-['Lexend_700Bold'] text-base leading-tight";
      break;
    case 'body':
      baseStyles = "font-['Lexend_400Regular'] text-sm leading-relaxed";
      break;
    case 'caption':
      baseStyles = "font-['Lexend_400Regular'] text-xs text-slate-500 dark:text-slate-400";
      break;
    case 'label':
      baseStyles = "font-['Lexend_700Bold'] text-[10px] uppercase tracking-wider text-slate-400";
      break;
  }

  return (
    <Text className={`${baseStyles} ${className}`} style={style} {...props}>
      {children}
    </Text>
  );
};
