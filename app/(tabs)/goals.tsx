import React from 'react';
import { View, ScrollView, TouchableOpacity } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { MaterialIcons } from '@expo/vector-icons';

export default function GoalsScreen() {
  return (
    <View className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 py-4 bg-white border-b border-gray-200">
        <TouchableOpacity className="p-2">
          <MaterialIcons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Typography variant="h3">Goals & Milestones</Typography>
        <TouchableOpacity className="p-2">
          <MaterialIcons name="more-vert" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="pt-6 px-4">
          <View className="flex-row items-center justify-between mb-6">
            <Typography variant="h2">Upcoming Milestones</Typography>
            <TouchableOpacity><Typography className="text-primary font-bold">View All</Typography></TouchableOpacity>
          </View>

          <View className="relative">
            <View className="absolute left-[23px] top-6 bottom-6 w-[2px] bg-black" />

            <View className="flex-row gap-3 pb-8">
              <View className="items-center">
                <View className="size-12 rounded-full bg-primary items-center justify-center border-4 border-white z-10">
                  <MaterialIcons name="emoji-events" size={24} color="white" />
                </View>
              </View>
              <Card className="flex-1 bg-white border-gray-200">
                <Typography variant="h3">Regional Championship</Typography>
                <View className="flex-row items-center gap-1 mt-1">
                  <MaterialIcons name="timer" size={16} color="#dc2626" />
                  <Typography className="text-primary font-medium text-xs">In 20 days</Typography>
                </View>
              </Card>
            </View>

            <View className="flex-row gap-3 pb-8">
              <View className="items-center">
                <View className="size-10 rounded-full bg-white items-center justify-center border-[3px] border-primary z-10">
                  <MaterialIcons name="flag" size={20} color="#dc2626" />
                </View>
              </View>
              <Card className="flex-1 bg-white border-gray-200 opacity-90">
                <Typography variant="h4">Team Qualifiers</Typography>
                <Typography variant="caption" className="mt-1">In 45 days</Typography>
              </Card>
            </View>

            <View className="flex-row gap-3 pb-2">
              <View className="items-center">
                <View className="size-10 rounded-full bg-white items-center justify-center border-2 border-gray-200 z-10">
                  <MaterialIcons name="camping" size={20} color="#94a3b8" />
                </View>
              </View>
              <Card className="flex-1 bg-white border-gray-200 opacity-60">
                <Typography variant="h4">Training Camp Starts</Typography>
                <Typography variant="caption" className="mt-1">In 2 months</Typography>
              </Card>
            </View>
          </View>
        </View>

        <View className="pt-6 px-4">
          <Typography variant="h2" className="mb-4">Weekly Goals</Typography>
          <View className="gap-3">
            <Card className="flex-row items-center justify-between border-gray-200">
              <View className="flex-row items-center gap-4 flex-1">
                <View className="size-12 bg-primary/10 rounded-lg items-center justify-center">
                  <MaterialIcons name="fitness-center" size={24} color="#dc2626" />
                </View>
                <View className="flex-1 pr-4">
                  <View className="flex-row justify-between items-baseline mb-1">
                    <Typography className="font-bold">Workout Target</Typography>
                    <Typography className="text-primary font-bold text-sm">4/4</Typography>
                  </View>
                  <View className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <View className="h-full bg-primary w-full" />
                  </View>
                  <Typography variant="caption" className="mt-1">Completed!</Typography>
                </View>
              </View>
              <View className="size-8 rounded-full bg-primary items-center justify-center">
                <MaterialIcons name="check" size={18} color="white" />
              </View>
            </Card>

            <Card className="flex-row items-center justify-between border-gray-200">
              <View className="flex-row items-center gap-4 flex-1">
                <View className="size-12 bg-red-100 rounded-lg items-center justify-center">
                  <MaterialIcons name="water-drop" size={24} color="#dc2626" />
                </View>
                <View className="flex-1 pr-4">
                  <View className="flex-row justify-between items-baseline mb-1">
                    <Typography className="font-bold">Hydration Streak</Typography>
                    <Typography className="text-slate-500 font-bold text-sm">5/7</Typography>
                  </View>
                  <View className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <View className="h-full bg-primary w-[71%]" />
                  </View>
                  <Typography variant="caption" className="mt-1">2 days left</Typography>
                </View>
              </View>
            </Card>
          </View>
        </View>

        <View className="pt-8 px-4 pb-12">
          <Typography variant="h2" className="mb-4">Achievements</Typography>
          <View className="flex-row flex-wrap gap-4">
            <Card className="w-[47%] items-center text-center border-gray-200">
              <View className="size-14 rounded-full bg-primary items-center justify-center mb-3">
                <MaterialIcons name="local-fire-department" size={30} color="white" />
              </View>
              <Typography variant="h4" className="text-sm">4 Week Streak</Typography>
              <Typography variant="caption">Consistency King</Typography>
            </Card>
            <Card className="w-[47%] items-center text-center border-gray-200">
              <View className="size-14 rounded-full bg-zinc-800 items-center justify-center mb-3">
                <MaterialIcons name="bolt" size={30} color="#dc2626" />
              </View>
              <Typography variant="h4" className="text-sm">Protein Pro</Typography>
              <Typography variant="caption">Macro Master</Typography>
            </Card>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
