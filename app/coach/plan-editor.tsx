import React from 'react';
import { View, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PlanEditorScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-gray-50">
      <ScreenHeader
        title="Plan Editor"
        rightElement={<TouchableOpacity><Typography className="text-primary font-bold">Save</Typography></TouchableOpacity>}
      />

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        <Card className="mb-6 border-gray-100">
          <View className="flex-row justify-between mb-4">
            <View>
              <Typography variant="h3">Google Sheet</Typography>
              <View className="flex-row items-center gap-2">
                <View className="size-2 rounded-full bg-emerald-500" />
                <Typography variant="caption">Last synced 2 mins ago</Typography>
              </View>
            </View>
            <View className="size-10 bg-green-100 rounded-full items-center justify-center">
              <MaterialIcons name="table-chart" size={24} color="#15803d" />
            </View>
          </View>

          <View className="h-24 bg-gray-100 rounded-lg mb-4 items-center justify-center border border-gray-200">
             <Typography variant="caption" className="font-bold">Week 4 - Hypertrophy.xlsx</Typography>
          </View>

          <Button
            label="Sync Now"
            variant="primary"
            onPress={() => router.push('/coach/sheet-mapping')}
            icon={<MaterialIcons name="sync" size={20} color="white" />}
          />
        </Card>

        <Card className="p-0 overflow-hidden mb-6 border-gray-100">
          <View className="p-4 flex-row items-center justify-between border-b border-gray-100">
            <View className="flex-1">
              <Typography className="font-bold">Two-Way Sync</Typography>
              <Typography variant="caption">Athlete completions update sheet.</Typography>
            </View>
            <Switch value={true} trackColor={{ true: '#dc2626' }} />
          </View>
          <View className="p-4 flex-row items-center justify-between opacity-50">
            <View className="flex-1">
              <Typography className="font-bold">Auto-Format Cells</Typography>
              <Typography variant="caption">Color code completion status.</Typography>
            </View>
            <Switch value={false} />
          </View>
        </Card>

        <View className="flex-row items-center justify-between mb-3 px-1">
          <Typography variant="h3">Workout Preview</Typography>
          <View className="bg-primary/10 px-2 py-1 rounded">
            <Typography className="text-[10px] text-primary font-bold">5 Exercises</Typography>
          </View>
        </View>

        <View className="gap-3 mb-20">
          {[
            { name: 'Back Squat', sets: 3, reps: 5, rpe: 8 },
            { name: 'Bench Press', sets: 3, reps: 8, rpe: 7 },
          ].map((ex, i) => (
            <Card key={i} className="relative overflow-hidden pl-5 border-gray-100">
              <View className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
              <View className="flex-row justify-between mb-3">
                <Typography variant="h4">{ex.name}</Typography>
                <MaterialIcons name="drag-handle" size={20} color="#cbd5e1" />
              </View>
              <View className="flex-row gap-2">
                {[
                  { label: 'Sets', val: ex.sets },
                  { label: 'Reps', val: ex.reps },
                  { label: 'RPE', val: ex.rpe },
                ].map((stat, j) => (
                  <View key={j} className="flex-1 bg-gray-50 rounded p-2 items-center">
                    <Typography variant="label">{stat.label}</Typography>
                    <Typography className="font-bold">{stat.val}</Typography>
                  </View>
                ))}
              </View>
            </Card>
          ))}

          <TouchableOpacity className="border-2 border-dashed border-gray-300 rounded-xl p-4 items-center flex-row justify-center gap-2">
            <MaterialIcons name="add" size={20} color="#94a3b8" />
            <Typography className="text-gray-500 font-bold">Add Empty Row</Typography>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
