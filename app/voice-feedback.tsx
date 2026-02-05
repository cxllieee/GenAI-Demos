import React from 'react';
import { View, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { MOCK_FEEDBACK } from '@/constants/mockData';

export default function VoiceFeedbackScreen() {
  return (
    <View className="flex-1 bg-white">
      <ScreenHeader title="Coach Feedback" />

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center gap-2 pt-2 mb-4">
          <MaterialIcons name="history" size={14} color="#dc2626" />
          <Typography variant="label" className="text-slate-500">Recent Comments</Typography>
        </View>

        <View className="gap-6">
          <View className="flex-row gap-3">
            <Image source={{ uri: MOCK_FEEDBACK[0].avatar }} className="size-10 rounded-full" />
            <View className="max-w-[85%]">
              <View className="flex-row items-baseline gap-2 mb-1">
                <Typography className="font-bold text-sm">Coach Mike</Typography>
                <Typography variant="caption" className="text-primary">2h ago</Typography>
              </View>
              <View className="bg-gray-50 p-4 rounded-2xl rounded-tl-none border border-gray-100">
                <Typography>Great intensity on the squats today. Keep that back straight!</Typography>
              </View>
            </View>
          </View>

          <View className="items-center justify-center py-2">
            <View className="bg-gray-200 px-3 py-1 rounded-full">
              <Typography variant="caption" className="font-bold">Today</Typography>
            </View>
          </View>

          <View className="flex-row self-end gap-3">
            <View className="max-w-[85%] items-end">
              <View className="flex-row items-baseline gap-2 mb-1">
                <Typography variant="caption">Transcribing...</Typography>
                <Typography className="font-bold text-sm">You</Typography>
              </View>
              <View className="bg-primary p-4 rounded-2xl rounded-tr-none shadow-md">
                <View className="flex-row items-center gap-2 mb-2">
                  <View className="size-2 bg-white rounded-full" />
                  <Typography className="text-[10px] font-bold text-white uppercase">Recording</Typography>
                </View>
                <Typography className="text-white font-medium">
                  Yeah, I felt a bit of tightness in my lower back during the second set. Should I lower the weight next time?
                </Typography>
                <View className="flex-row gap-1 mt-3 h-4 opacity-50">
                  <View className="w-1 bg-white rounded-full h-1" />
                  <View className="w-1 bg-white rounded-full h-4" />
                  <View className="w-1 bg-white rounded-full h-2" />
                  <View className="w-1 bg-white rounded-full h-4" />
                </View>
              </View>
            </View>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDw0vtZFW9bqvYFJwJqG6PkIlFUD51naGzDhwW9pUT1FtWlp82avXT9q5uxQPr4H3OTSABBz3snY1nKwLRABdIea8z_vC09TRd7a2hOQU7FnakPIzzlEjoGXavOAH-hyx_7WuJ1ke2ggvBhk7i-OVnMU6fF1g39x-y_CFCcSR3Kezm1IlFQr0NczuNpJqqiJopfHW86oXHNkwvWZ1ycve70uwyTynuOaZYK5F7F-lFSyahlhoi3maTYlYNUaQhXTA9x2z6rtsCd7RE' }}
              className="size-10 rounded-full border-2 border-primary"
            />
          </View>
        </View>
        <View className="h-32" />
      </ScrollView>

      <View className="bg-white border-t border-gray-100 p-4 pb-8 shadow-lg">
        <View className="flex-row items-end gap-3">
          <TouchableOpacity className="mb-1 p-2">
            <MaterialIcons name="add-circle" size={32} color="#94a3b8" />
          </TouchableOpacity>
          <View className="flex-1 bg-gray-50 rounded-2xl border border-gray-200 min-h-[50px] justify-center px-4">
            <TextInput placeholder="Type a message..." className="text-sm font-['Lexend_400Regular']" />
          </View>
          <View className="items-center gap-1">
            <TouchableOpacity className="size-14 bg-primary rounded-full items-center justify-center shadow-lg">
              <MaterialIcons name="mic" size={32} color="white" />
            </TouchableOpacity>
            <Typography variant="caption" className="text-primary font-bold uppercase">Voice Note</Typography>
          </View>
        </View>
      </View>
    </View>
  );
}
