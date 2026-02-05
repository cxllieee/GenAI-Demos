import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Typography } from './Typography';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';

interface ScreenHeaderProps {
  title: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
  className?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  showBack = true,
  rightElement,
  className = '',
}) => {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const iconColor = colorScheme === 'dark' ? '#ffffff' : '#0f172a';

  return (
    <View className={`flex-row items-center justify-between px-4 py-4 bg-white dark:bg-black border-b border-black/5 dark:border-white/5 ${className}`}>
      <View className="size-10">
        {showBack && (
          <TouchableOpacity
            onPress={() => router.back()}
            className="size-10 items-center justify-center rounded-full"
          >
            <MaterialIcons name="arrow-back" size={24} color={iconColor} />
          </TouchableOpacity>
        )}
      </View>

      <Typography variant="h3" className="flex-1 text-center font-['Lexend_700Bold']">
        {title}
      </Typography>

      <View className="size-10 items-center justify-center">
        {rightElement}
      </View>
    </View>
  );
};
