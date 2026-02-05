import React from 'react';
import { View, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MaterialIcons } from '@expo/vector-icons';
import { MOCK_USER, MOCK_WORKOUTS } from '@/constants/mockData';
import { useRouter } from 'expo-router';

export default function AthleteDashboard() {
  const router = useRouter();
  const todayWorkout = MOCK_WORKOUTS.find(w => w.isToday) || MOCK_WORKOUTS[0];

  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-5 pt-12 pb-5 bg-black">
        <View className="flex-row items-center gap-3">
          <View className="relative">
            <View className="size-12 rounded-full border-2 border-primary overflow-hidden">
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDw0vtZFW9bqvYFJwJqG6PkIlFUD51naGzDhwW9pUT1FtWlp82avXT9q5uxQPr4H3OTSABBz3snY1nKwLRABdIea8z_vC09TRd7a2hOQU7FnakPIzzlEjoGXavOAH-hyx_7WuJ1ke2ggvBhk7i-OVnMU6fF1g39x-y_CFCcSR3Kezm1IlFQr0NczuNpJqqiJopfHW86oXHNkwvWZ1ycve70uwyTynuOaZYK5F7F-lFSyahlhoi3maTYlYNUaQhXTA9x2z6rtsCd7RE' }}
                className="size-full"
              />
            </View>
            <View className="absolute bottom-0 right-0 size-3.5 bg-primary rounded-full border-2 border-black" />
          </View>
          <View>
            <Typography variant="caption" className="uppercase font-bold text-gray-400">Welcome back,</Typography>
            <Typography variant="h2" className="text-white">{MOCK_USER.name}</Typography>
          </View>
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity
            onPress={() => router.push('/coach')}
            className="size-11 rounded-full bg-zinc-800 items-center justify-center border border-zinc-700"
          >
            <MaterialIcons name="admin-panel-settings" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity className="size-11 rounded-full bg-zinc-800 items-center justify-center border border-zinc-700">
            <MaterialIcons name="notifications" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 pt-6" showsVerticalScrollIndicator={false}>
        {/* Weekly Streak */}
        <Card variant="elevated" className="bg-zinc-900 border-zinc-800 mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center gap-2">
              <MaterialIcons name="local-fire-department" size={22} color="#dc2626" />
              <Typography variant="label" className="text-white">Weekly Streak</Typography>
            </View>
            <View className="bg-primary px-3 py-1 rounded-full">
              <Typography className="text-[10px] font-bold text-white">{MOCK_USER.streak} Days</Typography>
            </View>
          </View>

          <View className="flex-row justify-between items-center">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <View key={i} className="items-center gap-2">
                <Typography variant="caption" className={i === 3 ? "text-primary font-bold" : ""}>{day}</Typography>
                <View className={`size-9 rounded-full items-center justify-center border ${
                  i < 3 ? "bg-zinc-900 border-zinc-800" : i === 3 ? "bg-primary border-primary" : "bg-zinc-800 border-zinc-700 opacity-40"
                }`}>
                  {i < 3 ? (
                    <MaterialIcons name="check" size={18} color="#dc2626" />
                  ) : i === 3 ? (
                    <Typography className="text-[10px] font-bold text-white">Today</Typography>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* Today's Workout */}
        <View className="flex-row items-center justify-between mb-4 px-1">
          <Typography variant="h3">Today's Workout</Typography>
          <TouchableOpacity onPress={() => router.push('/(tabs)/plans')}>
            <Typography className="text-primary font-bold">See all</Typography>
          </TouchableOpacity>
        </View>

        <Card className="p-0 overflow-hidden mb-6 relative" style={{ height: 280 }}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcXpFpNkrWCeILgNnvS-DCMj0vhYhfrQEP0Lz2R1T-fs2qFprY1Q7tfZXZAeb6HbmOrzZtsaYq-uFIFWzU-UgzOvEtvD2_sN5V7p1kaC1d07vrCbzBJCGlivoulE8Bt2cuAwDKuC8EvF_B2il8qEpfTvfy8lN1a5M4J7NYuRS7eNHk3_lCeJAVAKbgAeq2PTAEZAGF9ecqkUJrqIoIdUUVSR2VQZye2o6KfQ1Zv3fw-GItlcCR8PpD7i0zeZXMyrxbrweDPFzcFOU' }}
            className="w-full h-full opacity-60"
          />
          <View className="absolute inset-0 bg-black/40" />
          <View className="absolute bottom-0 left-0 right-0 p-6">
            <View className="bg-primary self-start px-2 py-1 rounded mb-2">
              <Typography className="text-[10px] font-bold text-white uppercase">Strength</Typography>
            </View>
            <Typography variant="h2" className="text-white mb-1">{todayWorkout.title}</Typography>
            <View className="flex-row items-center gap-2">
              <MaterialIcons name="schedule" size={18} color="#dc2626" />
              <Typography className="text-gray-300">{todayWorkout.duration} • {todayWorkout.difficulty}</Typography>
            </View>
            <Button
              label="Start Workout"
              className="mt-4"
              icon={<MaterialIcons name="play-arrow" size={22} color="white" />}
              onPress={() => router.push('/workout-logging')}
            />
          </View>
        </Card>

        {/* Nutrition */}
        <View className="flex-row items-center justify-between mb-4 px-1">
          <Typography variant="h3">Daily Nutrition</Typography>
          <TouchableOpacity onPress={() => router.push('/activity-hub')}>
            <View className="size-8 rounded-full bg-black items-center justify-center">
              <MaterialIcons name="add" size={20} color="white" />
            </View>
          </TouchableOpacity>
        </View>

        <Card variant="elevated" className="bg-zinc-900 border-zinc-800 mb-4 flex-row justify-between items-center">
          <View>
            <Typography variant="label" className="text-gray-400">Calories</Typography>
            <View className="flex-row items-baseline gap-1">
              <Typography variant="h1" className="text-white">{MOCK_USER.todayCalories.toLocaleString()}</Typography>
              <Typography className="text-zinc-500">/ {MOCK_USER.targetCalories.toLocaleString()}</Typography>
            </View>
            <View className="flex-row items-center gap-1 mt-2">
              <MaterialIcons name="local-fire-department" size={14} color="#dc2626" />
              <Typography className="text-primary text-xs font-bold">
                {MOCK_USER.targetCalories - MOCK_USER.todayCalories} kcal remaining
              </Typography>
            </View>
          </View>
          <View className="size-20 items-center justify-center relative">
            <View className="size-full rounded-full border-4 border-zinc-800" />
            <View className="absolute inset-0 items-center justify-center">
              <Typography className="text-xs font-bold text-white">77%</Typography>
            </View>
          </View>
        </Card>

        <View className="flex-row gap-4 mb-8">
          <Card className="flex-1 bg-zinc-900 border-zinc-800">
            <View className="flex-row justify-between mb-4">
              <Typography variant="label">Protein</Typography>
              <MaterialIcons name="egg" size={18} color="#dc2626" />
            </View>
            <Typography variant="h3" className="text-white">{MOCK_USER.protein}g</Typography>
            <Typography variant="caption">Target: {MOCK_USER.targetProtein}g</Typography>
          </Card>
          <Card className="flex-1 bg-zinc-900 border-zinc-800">
            <View className="flex-row justify-between mb-4">
              <Typography variant="label">Carbs</Typography>
              <MaterialIcons name="grain" size={18} color="#dc2626" />
            </View>
            <Typography variant="h3" className="text-white">{MOCK_USER.carbs}g</Typography>
            <Typography variant="caption">Target: {MOCK_USER.targetCarbs}g</Typography>
          </Card>
        </View>

        <View className="h-20" />
      </ScrollView>
    </View>
  );
}
