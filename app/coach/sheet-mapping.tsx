import React from 'react';
import { View, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { Button } from '@/components/ui/Button';

export default function SheetMappingScreen() {
  return (
    <View className="flex-1 bg-white">
      <ScreenHeader title="Sheet Mapping" />

      <ScrollView className="flex-1 px-4 pt-4" showsVerticalScrollIndicator={false}>
        <Typography variant="h1">Configure Integration</Typography>
        <Typography className="text-gray-500 mt-2">Connect your Google Sheet to sync workout plans.</Typography>

        <View className="py-6">
          <Typography variant="h3" className="mb-3">Sheet Source</Typography>
          <Card className="flex-col gap-4 border-gray-100">
            <View className="flex-row items-center gap-4">
              <View className="size-12 bg-primary/10 rounded-lg items-center justify-center">
                <MaterialIcons name="table-chart" size={24} color="#dc2626" />
              </View>
              <View className="flex-1">
                <Typography className="font-bold">Weekly Workout Plan_v2</Typography>
                <Typography variant="caption">Last synced: Today 9:41 AM</Typography>
              </View>
            </View>
            <View className="h-px bg-gray-100" />
            <Button label="Change Spreadsheet" size="sm" />
          </Card>
        </View>

        <View className="pb-6">
          <Typography variant="h3" className="mb-3">Sync Direction</Typography>
          <View className="gap-3">
            {[
              { title: 'Import Plan', sub: 'Sheet -> App', icon: 'download', active: true },
              { title: 'Export Progress', sub: 'App -> Sheet', icon: 'upload', active: false },
            ].map((dir, i) => (
              <Card key={i} className="flex-row items-center justify-between border-gray-100">
                <View className="flex-row items-center gap-3">
                  <View className="p-2 bg-gray-50 rounded-lg">
                    <MaterialIcons name={dir.icon as any} size={20} color={dir.active ? "#dc2626" : "#64748b"} />
                  </View>
                  <View>
                    <Typography className="font-bold text-sm">{dir.title}</Typography>
                    <Typography variant="caption">{dir.sub}</Typography>
                  </View>
                </View>
                <Switch value={dir.active} trackColor={{ true: '#dc2626' }} />
              </Card>
            ))}
          </View>
        </View>

        <View className="pb-20">
          <View className="flex-row justify-between items-end mb-3">
            <Typography variant="h3">Field Mapping</Typography>
            <Typography className="text-xs font-bold text-primary">Auto-detect</Typography>
          </View>

          <Card className="p-0 overflow-hidden border-gray-100">
            <View className="flex-row p-3 bg-gray-50 border-b border-gray-100">
              <Typography className="flex-1 text-[10px] font-bold text-gray-500 uppercase">App Field</Typography>
              <Typography className="flex-1 text-[10px] font-bold text-gray-500 uppercase">Sheet Column</Typography>
            </View>
            {[
              { app: 'Exercise Name', sheet: 'Column B', icon: 'fitness-center' },
              { app: 'Sets', sheet: 'Column D', icon: 'repeat' },
              { app: 'Reps', sheet: 'Column E', icon: 'numbers' },
              { app: 'RPE', sheet: 'Select Column', icon: 'speed' },
            ].map((row, i) => (
              <View key={i} className="flex-row items-center p-4 border-b border-gray-100">
                <View className="flex-1 flex-row items-center gap-2">
                  <MaterialIcons name={row.icon as any} size={18} color="#94a3b8" />
                  <Typography className="text-sm font-medium">{row.app}</Typography>
                </View>
                <View className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-2 flex-row justify-between items-center">
                  <Typography className="text-sm">{row.sheet}</Typography>
                  <MaterialIcons name="expand-more" size={18} color="#64748b" />
                </View>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 flex-row gap-3">
        <Button label="Cancel" variant="outline" className="flex-1" />
        <Button label="Save Configuration" className="flex-1" />
      </View>
    </View>
  );
}
