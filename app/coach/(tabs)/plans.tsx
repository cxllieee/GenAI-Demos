import React from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function CoachPlansScreen() {
  const router = useRouter();

  const mockPlans = [
    { id: '1', name: 'Hypertrophy Phase A', athletes: 12, lastUpdated: '2h ago' },
    { id: '2', name: 'Marathon Prep Elite', athletes: 5, lastUpdated: '1d ago' },
    { id: '3', name: 'Foundation Strength', athletes: 24, lastUpdated: '3d ago' },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <ScreenHeader title="Workout Plans" showBack={false} />

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between mb-4 px-1">
          <Typography variant="h3">Active Templates</Typography>
          <TouchableOpacity className="bg-primary/10 px-3 py-1 rounded-full">
            <Typography className="text-primary font-bold text-xs">View All</Typography>
          </TouchableOpacity>
        </View>

        <View className="gap-4">
          {mockPlans.map(plan => (
            <Card key={plan.id} className="p-4 border-gray-100">
              <View className="flex-row justify-between items-start">
                <View className="flex-1">
                  <Typography variant="h4" className="mb-1">{plan.name}</Typography>
                  <View className="flex-row items-center gap-3">
                    <View className="flex-row items-center gap-1">
                      <MaterialIcons name="groups" size={14} color="#64748b" />
                      <Typography variant="caption">{plan.athletes} Athletes</Typography>
                    </View>
                    <View className="flex-row items-center gap-1">
                      <MaterialIcons name="update" size={14} color="#64748b" />
                      <Typography variant="caption">Updated {plan.lastUpdated}</Typography>
                    </View>
                  </View>
                </View>
                <TouchableOpacity onPress={() => router.push('/coach/plan-editor')}>
                  <View className="size-10 bg-gray-50 rounded-full items-center justify-center border border-gray-100">
                    <MaterialIcons name="edit" size={20} color="#dc2626" />
                  </View>
                </TouchableOpacity>
              </View>
            </Card>
          ))}

          <TouchableOpacity
            className="border-2 border-dashed border-gray-300 rounded-2xl p-6 items-center justify-center gap-2 mt-2"
            onPress={() => router.push('/coach/plan-editor')}
          >
            <View className="size-12 bg-gray-100 rounded-full items-center justify-center">
              <MaterialIcons name="add" size={32} color="#94a3b8" />
            </View>
            <Typography className="text-gray-500 font-bold">Create New Plan</Typography>
          </TouchableOpacity>
        </View>
        <View className="h-24" />
      </ScrollView>
    </View>
  );
}
