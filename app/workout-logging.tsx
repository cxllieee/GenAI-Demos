import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';

export default function WorkoutLoggingScreen() {
  const [sets, setSets] = useState([
    { id: 1, prev: "100 kg x 10", weight: "100", reps: "10", completed: true },
    { id: 2, prev: "100 kg x 10", weight: "100", reps: "10", completed: true },
    { id: 3, prev: "100 kg x 10", weight: "", reps: "", completed: false },
  ]);

  return (
    <View className="flex-1 bg-white">
      <ScreenHeader
        title="00:42:15"
        rightElement={
          <Button label="Finish" size="sm" className="px-4" />
        }
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-6 pb-2 flex-row justify-between items-start">
          <View>
            <Typography variant="h1">Bench Press</Typography>
            <Typography variant="caption" className="mt-1 font-bold">Chest, Triceps • Barbell</Typography>
          </View>
          <TouchableOpacity className="size-10 bg-gray-100 rounded-full items-center justify-center">
            <MaterialIcons name="more-horiz" size={20} color="#dc2626" />
          </TouchableOpacity>
        </View>

        <View className="px-5 py-4">
          <View className="relative aspect-video rounded-2xl overflow-hidden bg-slate-200">
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3FeDMVvYeENRZO3M0mXl1YQ9wchcrvttwKGR3QM1khvA-vAQSCLZjm9K2ROY9ESQqmCzWMh_o8XUJf3EllUhmpnZfX7b0sgjq703bPxvJvvwu5VmI7ngbS8HNhz9HzfSzOB2GDx9EVGi_I9y5HG_m-yPkbni4LA9YhFIsLZiNqPUbNU99KYIANL0ZcvUeacYFixgc6uShNFo7GLsgys7garfum5TA42hksg6b1FJ_XD8-OtPuRyzs7dTu7Ow3Qw9u3R_QxXtq4CU' }}
              className="w-full h-full opacity-80"
            />
            <View className="absolute inset-0 items-center justify-center">
              <View className="size-14 bg-primary rounded-full items-center justify-center shadow-lg">
                <MaterialIcons name="play-arrow" size={32} color="white" />
              </View>
            </View>
            <View className="absolute bottom-3 left-3 bg-black/50 px-2 py-1 rounded">
              <Typography className="text-[10px] font-bold text-white uppercase">Tutorial</Typography>
            </View>
          </View>
        </View>

        <View className="px-5 pb-6">
          <Card variant="flat" className="flex-row items-center justify-between gap-4 border-zinc-200">
            <View className="flex-row items-start gap-3 flex-1">
              <View className="size-10 rounded-full bg-primary/10 items-center justify-center">
                <MaterialIcons name="fitness-center" size={20} color="#dc2626" />
              </View>
              <View>
                <Typography variant="label">Target</Typography>
                <Typography className="font-bold">3 sets x 10 reps @ RPE 8</Typography>
              </View>
            </View>
            <View className="w-px h-8 bg-gray-200" />
            <TouchableOpacity className="items-center">
              <MaterialIcons name="edit-note" size={24} color="#94a3b8" />
              <Typography className="text-[8px] font-bold uppercase text-gray-400">Note</Typography>
            </TouchableOpacity>
          </Card>

          <View className="flex-row items-center gap-2 mt-3">
            <MaterialIcons name="history" size={16} color="#94a3b8" />
            <Typography variant="caption">Last session: 100kg x 10, 10, 9</Typography>
          </View>
        </View>

        <View className="flex-1 bg-gray-50 rounded-t-[2rem] px-5 pt-8 min-h-[400px]">
          <View className="flex-row mb-4 px-2">
            <View className="w-8 items-center"><Typography variant="label">Set</Typography></View>
            <View className="flex-1 pl-2"><Typography variant="label" className="text-left">Previous</Typography></View>
            <View className="w-[72px] items-center"><Typography variant="label">kg</Typography></View>
            <View className="w-[72px] items-center"><Typography variant="label">Reps</Typography></View>
            <View className="w-11 items-center"><MaterialIcons name="check" size={18} color="#94a3b8" /></View>
          </View>

          {sets.map((set, index) => (
            <View key={set.id} className="flex-row items-center gap-3 mb-3 relative">
              {index === 2 && <View className="absolute -left-5 top-0 bottom-0 w-1 bg-primary rounded-r-full" />}
              <View className={`size-8 rounded-full items-center justify-center ${set.completed ? 'bg-primary/10' : 'bg-gray-200'}`}>
                <Typography className={`text-sm font-bold ${set.completed ? 'text-primary' : 'text-gray-600'}`}>{set.id}</Typography>
              </View>

              <View className="flex-1 pl-2">
                <Typography variant="caption" className="font-bold">{set.prev}</Typography>
              </View>

              <View className="w-[72px] h-12">
                <TextInput
                  className={`size-full rounded-xl text-center font-bold ${index === 2 ? 'bg-primary/5 border-2 border-primary/50' : 'bg-gray-200'}`}
                  value={set.weight}
                  keyboardType="numeric"
                  placeholder="-"
                />
              </View>

              <View className="w-[72px] h-12">
                <TextInput
                  className={`size-full rounded-xl text-center font-bold ${index === 2 ? 'bg-primary/5 border-2 border-primary/50' : 'bg-gray-200'}`}
                  value={set.reps}
                  keyboardType="numeric"
                  placeholder="-"
                />
              </View>

              <TouchableOpacity className={`size-11 rounded-xl items-center justify-center ${set.completed ? 'bg-primary' : 'bg-gray-200'}`}>
                <MaterialIcons name="check" size={24} color={set.completed ? "white" : "#94a3b8"} />
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity className="mt-4 flex-row items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-300 rounded-xl">
            <MaterialIcons name="add" size={20} color="#94a3b8" />
            <Typography className="text-sm font-bold text-gray-400">Add Set</Typography>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View className="p-4 bg-white/90">
        <Button
          variant="black"
          label="Next Exercise"
          icon={<MaterialIcons name="arrow-forward" size={20} color="white" />}
          className="h-14"
        />
      </View>
    </View>
  );
}
