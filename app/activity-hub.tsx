import React from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { MOCK_RECENT_ACTIVITY } from '@/constants/mockData';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

export default function ActivityHubScreen() {
  const router = useRouter();

  const handleLogMeal = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      router.push({
        pathname: '/meal-review',
        params: { imageUri: result.assets[0].uri }
      });
    }
  };

  return (
    <View className="flex-1 bg-white">
      <ScreenHeader
        title="Activity Log"
        rightElement={<Typography className="text-primary font-bold">EDIT</Typography>}
      />

      <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>
        <View className="gap-4 mb-6">
          <TouchableOpacity
            onPress={handleLogMeal}
            className="group relative flex-row min-h-[110px] items-center justify-between rounded-2xl bg-black p-6 shadow-lg"
          >
            <View className="absolute left-0 top-0 h-full w-1.5 bg-primary" />
            <View className="pl-2">
              <Typography variant="h2" className="text-white">Log Meal</Typography>
              <Typography className="text-gray-400">Track calories & macros</Typography>
            </View>
            <View className="size-14 bg-white/10 rounded-full items-center justify-center">
              <MaterialIcons name="restaurant" size={32} color="#dc2626" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/workout-logging')}
            className="group relative flex-row min-h-[110px] items-center justify-between rounded-2xl bg-black p-6 shadow-lg"
          >
            <View className="absolute left-0 top-0 h-full w-1.5 bg-primary" />
            <View className="pl-2">
              <Typography variant="h2" className="text-white">Log Workout</Typography>
              <Typography className="text-gray-400">Record sets & reps</Typography>
            </View>
            <View className="size-14 bg-white/10 rounded-full items-center justify-center">
              <MaterialIcons name="fitness-center" size={32} color="#dc2626" />
            </View>
          </TouchableOpacity>
        </View>

        <View className="mb-8">
          <View className="flex-row items-center justify-between bg-primary rounded-xl p-5 shadow-lg">
            <View className="flex-row items-center gap-4">
              <View className="size-12 bg-black/20 rounded-full items-center justify-center">
                <MaterialIcons name="local-fire-department" size={24} color="white" />
              </View>
              <View>
                <Typography variant="label" className="text-white/70">Current Streak</Typography>
                <Typography variant="h2" className="text-white">12 Days</Typography>
              </View>
            </View>
            <View className="w-px h-10 bg-white/20" />
            <View>
              <Typography variant="label" className="text-white/70">Today's Cal</Typography>
              <Typography className="text-white font-bold text-xl">1,250 <Typography className="text-white/60 text-sm font-normal">/ 2,400</Typography></Typography>
            </View>
          </View>
        </View>

        <View className="flex-1 bg-gray-50 rounded-t-[2.5rem] px-6 pt-8 -mx-6">
          <View className="flex-row items-center justify-between mb-6">
            <Typography variant="h3">Recent Activity</Typography>
            <TouchableOpacity className="flex-row items-center gap-1">
              <Typography className="text-xs font-bold text-primary uppercase">View All</Typography>
              <MaterialIcons name="arrow-forward" size={14} color="#dc2626" />
            </TouchableOpacity>
          </View>

          <View className="gap-5 pb-20">
            <View className="flex-row items-center gap-4">
              <Typography variant="label" className="text-gray-400">Today</Typography>
              <View className="flex-1 h-px bg-gray-200" />
            </View>

            {MOCK_RECENT_ACTIVITY.map(activity => (
              <Card key={activity.id} className="flex-row items-center justify-between p-3 border-gray-100">
                <View className="flex-row items-center gap-4 flex-1">
                  {activity.image ? (
                    <Image source={{ uri: activity.image }} className="size-16 rounded-xl bg-gray-100" />
                  ) : (
                    <View className="size-16 rounded-xl bg-gray-50 border border-gray-100 items-center justify-center">
                      <MaterialIcons name={activity.type === 'workout' ? 'directions-run' : 'restaurant'} size={30} color="black" />
                    </View>
                  )}
                  <View>
                    <Typography className="font-bold">{activity.title}</Typography>
                    <View className="flex-row items-center gap-2 mt-1">
                      <View className="bg-gray-100 px-2 py-0.5 rounded">
                        <Typography className="text-[10px] font-bold text-gray-600">{activity.category}</Typography>
                      </View>
                      <Typography className="text-primary font-bold text-xs">{activity.value}</Typography>
                    </View>
                  </View>
                </View>
                <View className="items-end">
                  <Typography variant="caption">{activity.time}</Typography>
                  <MaterialIcons
                    name="check-circle"
                    size={20}
                    color={activity.status === 'completed' || activity.status === 'on-plan' ? '#dc2626' : '#e2e8f0'}
                  />
                </View>
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>

      <TouchableOpacity
        className="absolute bottom-6 right-6 size-16 bg-black rounded-full items-center justify-center shadow-lg border-2 border-primary"
      >
        <MaterialIcons name="add" size={32} color="#dc2626" />
      </TouchableOpacity>
    </View>
  );
}
