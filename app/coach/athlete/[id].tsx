import React from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { MOCK_ATHLETES } from '@/constants/mockData';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function AthleteDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const athlete = MOCK_ATHLETES.find(a => a.id === id) || MOCK_ATHLETES[0];

  return (
    <View className="flex-1 bg-white">
      <ScreenHeader
        title="Athlete Detail"
        rightElement={
          <TouchableOpacity onPress={() => router.push('/coach/plan-editor')}>
            <Typography className="text-primary font-bold">Edit Plan</Typography>
          </TouchableOpacity>
        }
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="items-center py-8">
          <View className="relative">
            <Image source={{ uri: athlete.image }} className="size-32 rounded-full border-4 border-white shadow-xl" />
            <View className="absolute bottom-1 right-1 bg-primary border-4 border-white rounded-full p-1.5">
              <MaterialIcons name="check" size={16} color="white" />
            </View>
          </View>
          <View className="items-center mt-5">
            <Typography variant="h1">{athlete.name}</Typography>
            <Typography className="text-gray-500 font-medium mt-1">{athlete.program} • Advanced</Typography>
            <Typography variant="caption" className="mt-1">Active since {athlete.activeSince}</Typography>
          </View>
        </View>

        <View className="flex-row gap-3 px-4 mb-6">
          <Card className="flex-1 items-center gap-1 border-gray-100">
            <MaterialIcons name="monitor-weight" size={20} color="#64748b" />
            <Typography variant="label">Weight</Typography>
            <Typography variant="h3">{athlete.weight} lbs</Typography>
            <View className="bg-red-50 px-1.5 py-0.5 rounded"><Typography className="text-primary text-[10px] font-bold">{athlete.weightChange}%</Typography></View>
          </Card>
          <Card className="flex-1 items-center gap-1 border-gray-100">
            <MaterialIcons name="check-circle" size={20} color="#64748b" />
            <Typography variant="label">Compliance</Typography>
            <Typography variant="h3">94%</Typography>
            <View className="bg-red-50 px-1.5 py-0.5 rounded"><Typography className="text-primary text-[10px] font-bold">-2%</Typography></View>
          </Card>
          <Card className="flex-1 items-center gap-1 border-gray-100">
            <MaterialIcons name="fitness-center" size={20} color="#64748b" />
            <Typography variant="label">Workouts</Typography>
            <Typography variant="h3">12/15</Typography>
            <View className="bg-gray-100 px-1.5 py-0.5 rounded"><Typography className="text-gray-500 text-[10px] font-bold">+1</Typography></View>
          </Card>
        </View>

        <View className="flex-row border-b border-gray-200 px-4">
          {['Overview', 'Workouts', 'Meals', 'Videos'].map((tab, i) => (
            <TouchableOpacity key={tab} className={`flex-1 items-center pb-3 ${i === 0 ? 'border-b-4 border-primary' : ''}`}>
              <Typography className={`text-sm font-bold ${i === 0 ? 'text-black' : 'text-gray-500'}`}>{tab}</Typography>
            </TouchableOpacity>
          ))}
        </View>

        <View className="p-4 gap-6">
          <Card className="border-gray-100">
            <Typography variant="caption" className="font-bold">Weight Trend (30 Days)</Typography>
            <View className="flex-row items-baseline gap-2 mt-1">
              <Typography variant="h1" className="text-3xl">-4 lbs</Typography>
              <View className="bg-red-50 px-2 py-0.5 rounded-full flex-row items-center gap-1">
                <MaterialIcons name="trending-down" size={14} color="#dc2626" />
                <Typography className="text-primary text-xs font-bold">-2.5%</Typography>
              </View>
            </View>
            <View className="h-40 w-full mt-6 bg-gray-50 rounded-lg items-center justify-center">
               <Typography variant="caption">Chart Placeholder</Typography>
            </View>
          </Card>

          <View className="mb-20">
            <Typography variant="h3" className="mb-3">Recent Activity</Typography>
            <View className="gap-3">
              {[
                { title: '5k Run Completed', time: 'Today, 8:30 AM', icon: 'directions-run' },
                { title: 'Lunch Logged', time: 'Today, 1:15 PM', icon: 'restaurant' },
              ].map((activity, i) => (
                <Card key={i} className="flex-row items-center gap-3 border-gray-100">
                  <View className="size-10 bg-gray-100 rounded-full items-center justify-center">
                    <MaterialIcons name={activity.icon as any} size={20} color="black" />
                  </View>
                  <View className="flex-1">
                    <Typography className="font-bold text-sm">{activity.title}</Typography>
                    <Typography variant="caption">{activity.time}</Typography>
                  </View>
                  <MaterialIcons name="chevron-right" size={18} color="#94a3b8" />
                </Card>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
