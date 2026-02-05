import React from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { MOCK_FEEDBACK } from '@/constants/mockData';
import { useRouter } from 'expo-router';

export default function FeedbackScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <ScreenHeader title="Coach Feedback" />

      <View className="flex-row gap-3 px-4 py-4 border-b border-gray-100">
        <TouchableOpacity className="bg-primary px-5 py-1.5 rounded-full shadow-md">
          <Typography className="text-white font-bold text-sm">All</Typography>
        </TouchableOpacity>
        {['Workouts', 'Meals', 'Check-ins'].map(tab => (
          <TouchableOpacity key={tab} className="bg-white border border-gray-200 px-5 py-1.5 rounded-full">
            <Typography className="text-gray-600 font-medium text-sm">{tab}</Typography>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView className="flex-1 px-4 pt-6" showsVerticalScrollIndicator={false}>
        <Typography variant="h3" className="mb-3 px-1 uppercase tracking-wide">Today</Typography>
        <View className="gap-4 mb-6">
          {MOCK_FEEDBACK.map(item => (
            <Card key={item.id} className="p-4 border-zinc-200">
              <View className="flex-row gap-4">
                <View className="relative shrink-0">
                  <Image source={{ uri: item.avatar }} className="size-12 rounded-full border-2 border-white shadow-sm" />
                  <View className="absolute -bottom-1 -right-1 bg-zinc-800 rounded-full p-1 border-2 border-white">
                    <MaterialIcons name={item.category as any} size={10} color="white" />
                  </View>
                </View>
                <View className="flex-1">
                  <View className="flex-row justify-between items-baseline mb-0.5">
                    <Typography className="font-bold text-base">{item.title}</Typography>
                    <Typography variant="caption">{item.time}</Typography>
                  </View>
                  <Typography className="text-primary text-[10px] font-bold uppercase tracking-wide mb-1">{item.coach}</Typography>
                  <Typography variant="body" className="text-gray-600">{item.message}</Typography>
                  {item.attachment && (
                    <View className="mt-3 bg-gray-50 p-2 rounded-lg self-start flex-row items-center gap-2">
                      <MaterialIcons name="image" size={14} color="#94a3b8" />
                      <Typography variant="caption">{item.attachment}</Typography>
                    </View>
                  )}
                </View>
              </View>
            </Card>
          ))}
        </View>

        <Typography variant="h3" className="mb-3 px-1 uppercase tracking-wide">Yesterday</Typography>
        <Card className="p-4 border-zinc-200 opacity-90 mb-20">
          <View className="flex-row gap-4">
            <View className="relative shrink-0">
              <Image
                source={{ uri: MOCK_FEEDBACK[0].avatar }}
                className="size-12 rounded-full border-2 border-white shadow-sm grayscale"
              />
              <View className="absolute -bottom-1 -right-1 bg-zinc-800 rounded-full p-1 border-2 border-white">
                <MaterialIcons name="fitness-center" size={10} color="white" />
              </View>
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between items-baseline mb-0.5">
                <Typography className="font-bold text-base">Lower Body Power</Typography>
                <Typography variant="caption">1d ago</Typography>
              </View>
              <Typography className="text-primary text-[10px] font-bold uppercase tracking-wide mb-1">Coach Mike</Typography>
              <Typography variant="body" className="text-gray-600">
                Squat depth looked a bit shallow on the 3rd set. Let's work on hip mobility next session.
              </Typography>
            </View>
          </View>
        </Card>
      </ScrollView>

      <TouchableOpacity
        onPress={() => router.push('/voice-feedback')}
        className="absolute bottom-6 right-6 size-14 bg-primary rounded-full items-center justify-center shadow-lg"
      >
        <MaterialIcons name="add-comment" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
}
