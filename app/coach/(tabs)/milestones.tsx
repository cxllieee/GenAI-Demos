import React from 'react';
import { View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { MOCK_ATHLETES } from '@/constants/mockData';

export default function CoachMilestonesScreen() {
  const mockMilestones = [
    { id: '1', title: 'Regional Championship', date: 'In 20 days', athlete: MOCK_ATHLETES[0] },
    { id: '2', title: 'Powerlifting Meet', date: 'In 12 days', athlete: MOCK_ATHLETES[1] },
    { id: '3', title: 'Qualifiers', date: 'In 45 days', athlete: MOCK_ATHLETES[0] },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <ScreenHeader title="Global Milestones" showBack={false} />

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between mb-6 px-1">
          <Typography variant="h3">Upcoming Events</Typography>
          <MaterialIcons name="filter-list" size={20} color="#64748b" />
        </View>

        <View className="gap-4">
          {mockMilestones.map(m => (
            <Card key={m.id} className="p-4 border-gray-100 flex-row gap-4 items-center">
              <View className="size-14 rounded-xl bg-primary/10 items-center justify-center">
                 <MaterialIcons name="emoji-events" size={28} color="#dc2626" />
              </View>
              <View className="flex-1">
                <Typography variant="h4">{m.title}</Typography>
                <View className="flex-row items-center gap-2 mt-1">
                  <Image source={{ uri: m.athlete.image }} className="size-5 rounded-full" />
                  <Typography variant="caption" className="font-bold text-slate-700">{m.athlete.name}</Typography>
                  <View className="size-1 bg-gray-300 rounded-full" />
                  <Typography className="text-primary text-[10px] font-bold uppercase">{m.date}</Typography>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="#94a3b8" />
            </Card>
          ))}

          <View className="mt-8">
            <Typography variant="label" className="mb-4">Recent Achievements</Typography>
            <View className="gap-3">
               {[
                 { text: 'Sarah Johnson reached 100% compliance this week!', icon: 'star' },
                 { text: 'Mike Ross set a new PR in Bench Press', icon: 'trending-up' }
               ].map((a, i) => (
                 <View key={i} className="flex-row items-center gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                   <View className="size-8 bg-emerald-100 rounded-full items-center justify-center">
                     <MaterialIcons name={a.icon as any} size={16} color="#059669" />
                   </View>
                   <Typography className="text-sm flex-1">{a.text}</Typography>
                 </View>
               ))}
            </View>
          </View>
        </View>
        <View className="h-24" />
      </ScrollView>
    </View>
  );
}
