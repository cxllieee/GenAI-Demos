import React from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { MaterialIcons } from '@expo/vector-icons';
import { MOCK_ATHLETES } from '@/constants/mockData';
import { useRouter } from 'expo-router';

export default function AthletesListScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-gray-50">
      <View className="bg-white border-b border-gray-200 px-4 pt-12 pb-3">
        <View className="flex-row items-center justify-between mb-4">
          <Typography variant="h2">Athletes</Typography>
          <View className="flex-row gap-3">
            <TouchableOpacity className="p-2"><MaterialIcons name="search" size={24} color="#64748b" /></TouchableOpacity>
            <TouchableOpacity className="p-2"><MaterialIcons name="notifications" size={24} color="#64748b" /></TouchableOpacity>
            <View className="size-8 rounded-full bg-zinc-800 overflow-hidden">
               <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-mXsp2pO3tEmBWLEGfMNrJbNHsv-HtN88Ltp2QGcDuy_Tx9FxPo4Yu6pyC8oTU390PHkD5YP28Vb4d59SvXnLPA6pgm_oJ7vAG1FWbjszXgWPwOUVA1ihcFwmFS-LZSwdeHhVLpvjLuNZi-hMYVMRxQn3e_219pKojheLbZcV6O14God6y6uKMpGh8wurj7qWutpPjHSsZ4gPkkBW3QNjigt7JwSI2XNRqlJzOmHEmDzBP18hRKtT7Yqv2s71iRd_G-8q7MvrqN8' }} className="size-full" />
            </View>
          </View>
        </View>
        <View className="flex-row gap-2">
          <TouchableOpacity className="bg-primary px-4 py-2 rounded-full shadow-sm">
            <Typography className="text-white font-bold text-xs">All Athletes</Typography>
          </TouchableOpacity>
          <TouchableOpacity className="bg-white border border-gray-200 px-4 py-2 rounded-full flex-row items-center gap-2">
            <Typography className="text-gray-600 font-bold text-xs">At Risk</Typography>
            <View className="bg-red-100 px-1.5 py-0.5 rounded-full"><Typography className="text-red-600 text-[10px] font-bold">3</Typography></View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row gap-3 mb-6">
          <Card className="flex-1 p-4 border-gray-100">
            <Typography variant="label">Avg Adherence</Typography>
            <View className="flex-row items-end gap-2 mt-1">
              <Typography variant="h2">87%</Typography>
              <Typography className="text-primary text-xs font-bold mb-1">▲ 2%</Typography>
            </View>
          </Card>
          <Card className="flex-1 p-4 border-gray-100">
            <Typography variant="label">Active Plans</Typography>
            <View className="flex-row items-end gap-2 mt-1">
              <Typography variant="h2">24</Typography>
              <Typography variant="caption" className="mb-1">Total</Typography>
            </View>
          </Card>
        </View>

        <View className="flex-row items-center justify-between mb-4 px-1">
          <Typography variant="label" className="text-gray-500">Athlete List</Typography>
          <TouchableOpacity className="flex-row items-center gap-1">
            <Typography className="text-primary text-xs font-bold">Sort by Adherence</Typography>
            <MaterialIcons name="sort" size={14} color="#dc2626" />
          </TouchableOpacity>
        </View>

        <View className="gap-4 pb-24">
          {MOCK_ATHLETES.map(athlete => (
            <TouchableOpacity key={athlete.id} onPress={() => router.push(`/coach/athlete/${athlete.id}`)}>
              <Card className={`p-4 border-gray-100 ${athlete.status === 'At Risk' ? 'border-l-4 border-l-primary' : ''}`}>
                <View className="flex-row items-start justify-between">
                  <View className="flex-row items-center gap-3">
                    <Image source={{ uri: athlete.image }} className="size-12 rounded-full" />
                    <View>
                      <Typography variant="h4">{athlete.name}</Typography>
                      <Typography variant="caption">{athlete.program} • Wk {athlete.week}</Typography>
                    </View>
                  </View>
                  <View className={`px-2.5 py-1 rounded-full ${athlete.status === 'At Risk' ? 'bg-red-100' : 'bg-gray-100'}`}>
                    <Typography className={`text-[10px] font-bold uppercase ${athlete.status === 'At Risk' ? 'text-red-600' : 'text-gray-600'}`}>
                      {athlete.status}
                    </Typography>
                  </View>
                </View>

                <View className="flex-row gap-4 pt-4 mt-4 border-t border-gray-100">
                  <View className="flex-1">
                    <View className="flex-row justify-between mb-1">
                      <Typography variant="caption">Workout</Typography>
                      <Typography className={`text-xs font-bold ${athlete.workoutAdherence < 50 ? 'text-red-600' : ''}`}>{athlete.workoutAdherence}%</Typography>
                    </View>
                    <View className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <View className={`h-full rounded-full ${athlete.workoutAdherence < 50 ? 'bg-red-600' : 'bg-primary'}`} style={{ width: `${athlete.workoutAdherence}%` }} />
                    </View>
                  </View>
                  <View className="flex-1">
                    <View className="flex-row justify-between mb-1">
                      <Typography variant="caption">Nutrition</Typography>
                      <Typography className="text-xs font-bold">{athlete.nutritionAdherence}%</Typography>
                    </View>
                    <View className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <View className="h-full bg-zinc-800 rounded-full" style={{ width: `${athlete.nutritionAdherence}%` }} />
                    </View>
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity className="absolute bottom-6 right-6 size-14 bg-primary rounded-full items-center justify-center shadow-lg border-4 border-white">
        <MaterialIcons name="add" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
}
