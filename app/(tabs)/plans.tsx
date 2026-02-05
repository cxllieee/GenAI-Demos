import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { MaterialIcons } from '@expo/vector-icons';
import { MOCK_WORKOUTS } from '@/constants/mockData';
import { useRouter } from 'expo-router';

export default function PlansScreen() {
  const [activeTab, setActiveTab] = useState('workouts');
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 py-4 bg-white border-b border-gray-100">
        <TouchableOpacity onPress={() => router.back()} className="size-10 items-center justify-center rounded-full">
          <MaterialIcons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Typography variant="h3">My Plan</Typography>
        <TouchableOpacity className="size-10 items-center justify-center rounded-full">
          <MaterialIcons name="calendar-today" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <View className="px-4 py-2 mt-2">
        <View className="flex-row p-1 rounded-xl bg-black">
          <TouchableOpacity
            onPress={() => setActiveTab('workouts')}
            className={`flex-1 py-2.5 items-center justify-center rounded-lg ${activeTab === 'workouts' ? 'bg-primary' : ''}`}
          >
            <Typography className={`text-sm font-bold ${activeTab === 'workouts' ? 'text-white' : 'text-gray-400'}`}>Workouts</Typography>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('meals')}
            className={`flex-1 py-2.5 items-center justify-center rounded-lg ${activeTab === 'meals' ? 'bg-primary' : ''}`}
          >
            <Typography className={`text-sm font-bold ${activeTab === 'meals' ? 'text-white' : 'text-gray-400'}`}>Meals</Typography>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row items-end justify-between mb-4">
          <View>
            <Typography variant="h2">Week 4</Typography>
            <Typography variant="caption" className="mt-1">
              Focus: <Typography className="font-bold text-slate-700">Hypertrophy & Strength</Typography>
            </Typography>
          </View>
          <View className="bg-primary/10 px-2 py-1 rounded border border-primary/20">
            <Typography className="text-[10px] font-bold text-primary">Current</Typography>
          </View>
        </View>

        <View className="w-full bg-gray-200 h-1.5 rounded-full mt-2 overflow-hidden">
          <View className="bg-primary h-full w-[45%]" />
        </View>
        <View className="flex-row justify-between mt-1.5">
          <Typography variant="caption">3 of 6 sessions completed</Typography>
          <Typography variant="caption" className="font-bold">50%</Typography>
        </View>

        <View className="mt-6 gap-4">
          {MOCK_WORKOUTS.map((workout) => (
            <Card
              key={workout.id}
              className={`p-0 overflow-hidden border-gray-100 ${workout.isToday ? 'ring-2 ring-primary border-primary' : ''}`}
            >
              <TouchableOpacity className="p-5 flex-row gap-4" disabled={workout.locked}>
                <View className="flex-1 gap-4">
                  <View>
                    <View className="flex-row items-center gap-2 mb-1.5">
                      <Typography variant="label" className="text-primary">Day {workout.day}</Typography>
                      {workout.completed && <MaterialIcons name="check-circle" size={16} color="#22c55e" />}
                      {workout.isToday && <Typography className="text-primary text-[10px] font-bold">• Today</Typography>}
                    </View>

                    <View className="flex-row items-start justify-between">
                      <Typography variant="h3">{workout.title}</Typography>
                      <View className="bg-gray-100 px-2 py-1 rounded-md">
                        <MaterialIcons name="play-circle-outline" size={18} color="#94a3b8" />
                      </View>
                    </View>

                    <View className="flex-row items-center gap-2 mt-2">
                      <Typography variant="caption">{workout.duration}</Typography>
                      <View className="size-1 bg-gray-300 rounded-full" />
                      {workout.tags.map(tag => (
                        <View key={tag} className="bg-primary/5 px-1.5 py-0.5 rounded">
                          <Typography className="text-[10px] text-primary font-bold">{tag}</Typography>
                        </View>
                      ))}
                    </View>
                  </View>

                  {workout.completed ? (
                    <View className="bg-gray-100 self-start px-4 py-2 rounded-lg border border-gray-200">
                      <Typography className="text-xs font-bold text-gray-600">Completed</Typography>
                    </View>
                  ) : workout.locked ? (
                    <View className="flex-row items-center gap-2">
                      <MaterialIcons name="lock" size={16} color="#94a3b8" />
                      <Typography className="text-xs font-bold text-gray-400">Locked</Typography>
                    </View>
                  ) : (
                    <TouchableOpacity
                      className="bg-primary flex-row items-center justify-center gap-2 py-3 rounded-lg self-stretch"
                      onPress={() => router.push('/workout-logging')}
                    >
                      <MaterialIcons name="play-arrow" size={20} color="white" />
                      <Typography className="text-sm font-bold text-white">Start Session</Typography>
                    </TouchableOpacity>
                  )}
                </View>

                {workout.locked && (
                  <View className="w-24 h-32 bg-gray-100 rounded-xl overflow-hidden opacity-50">
                    <Image
                      source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2a8lFTaEr81xNMDi5sWFkRyVsgki1heJm63xsI_HL_i_fFcLxd6RyBSL06ReQGaUflUJOdAe-GNh3GD2awpP1xFKx3Mpla1oALTSyvrQrKdaDpKCpzoYzFXugZjO2NDQynf98_OVSp5gozrL7xm9Zxw76UquHZaKb0R5ap_D4uvaD1TMt_qVBUwYPU3Tzp46HHjS2oEgW-cDR_Fnw2GlQwwFlq8yDyV9ZWfE_3rhxTXQraCzPF5zU0TmekMqvgC9eBy2nc2RJnGE' }}
                      className="w-full h-full grayscale"
                    />
                  </View>
                )}
              </TouchableOpacity>
            </Card>
          ))}
        </View>
        <View className="h-20" />
      </ScrollView>

      <TouchableOpacity className="absolute bottom-6 right-6 size-14 bg-black rounded-full items-center justify-center shadow-lg border border-primary/20">
        <MaterialIcons name="add" size={32} color="#dc2626" />
      </TouchableOpacity>
    </View>
  );
}
