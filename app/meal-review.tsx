import React, { useEffect, useState } from 'react';
import { View, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Typography } from '@/components/ui/Typography';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { analyzeMealImage, AnalysisResult } from '@/services/aiService';

export default function MealReviewScreen() {
  const { imageUri } = useLocalSearchParams<{ imageUri?: string }>();
  const [analyzing, setAnalyzing] = useState(true);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function performAnalysis() {
      if (imageUri) {
        const data = await analyzeMealImage(imageUri);
        setResult(data);
        setAnalyzing(false);
      } else {
        // Fallback for demo if no image provided
        setTimeout(() => {
          setResult({
            items: [
              { name: 'Chicken Breast', serving: '150g', cal: '165 kcal', macro: '31g Protein', icon: 'egg-alt' },
              { name: 'Brown Rice', serving: '1 cup', cal: '216 kcal', macro: '45g Carbs', icon: 'rice-bowl' },
              { name: 'Broccoli', serving: '80g', cal: '55 kcal', macro: '11g Carbs', icon: 'nutrition' },
            ],
            summary: "Excellent choice! This meal perfectly aligns with your high-protein target for today. The brown rice provides the complex carbs needed for your upcoming workout.",
            totalCalories: 436
          });
          setAnalyzing(false);
        }, 2000);
      }
    }
    performAnalysis();
  }, [imageUri]);

  return (
    <View className="flex-1 bg-white">
      <ScreenHeader title="Review Meal" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 py-4">
          <View className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-200">
            {imageUri ? (
              <Image source={{ uri: imageUri }} className="size-full" />
            ) : (
              <Image
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATwTrhszbjwH9Amk9UJrTTNPgZ7BY3kkXMF-U0jo3xUpvIjU5A-OuCCPiKcEIBXxzd8o8R89Jz_B1OR_zJmeQGx7n3QQDu02zIVkAmlbPn2PcQRjopaVAlSdaI7OYEPMaG7-EJ3668sJDjj_AonmIeJ0XifdTQJsnL4el1V8RcNe1F9LKBTBBOhdVMmY9xONqZHSUFG3gTxf-JrkgoNmrc26x7r6LeE6aqgSYVOpIaxipAgWY_z8KtML9agu6osRYt4p4qCOeKvIo' }}
                className="w-full h-full"
              />
            )}
            <View className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
            <View className="absolute bottom-4 left-4 right-4 flex-row justify-between items-end">
              <View className="bg-primary px-3 py-1 rounded-full flex-row items-center gap-1.5 shadow-sm">
                {analyzing ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <MaterialIcons name="auto-awesome" size={16} color="white" />
                )}
                <Typography className="text-[10px] font-bold text-white">
                  {analyzing ? 'AI Analyzing...' : 'AI Analyzed'}
                </Typography>
              </View>
              <TouchableOpacity className="size-10 bg-white/20 rounded-full items-center justify-center">
                <MaterialIcons name="edit" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {!analyzing && result && (
          <>
            <View className="px-4 mb-6">
               <Card className="bg-emerald-50 border-emerald-100 p-4">
                  <View className="flex-row items-center gap-2 mb-1">
                    <MaterialIcons name="insights" size={18} color="#059669" />
                    <Typography className="text-emerald-700 font-bold">GenAI Summary</Typography>
                  </View>
                  <Typography variant="body" className="text-emerald-800">
                    {result.summary}
                  </Typography>
               </Card>
            </View>

            <View className="px-4 pb-4">
              <Typography variant="label" className="mb-2 pl-1">Meal Type</Typography>
              <Card className="bg-gray-50 border-gray-200 p-4 flex-row justify-between items-center">
                <Typography className="font-medium">Lunch</Typography>
                <MaterialIcons name="expand-more" size={24} color="#64748b" />
              </Card>
            </View>

            <Typography variant="h3" className="px-5 pt-4 pb-2">Detected Items</Typography>
            <View className="px-4">
              <Card className="p-0 overflow-hidden border-gray-100">
                {result.items.map((item, i) => (
                  <View key={i} className={`flex-row items-center justify-between p-4 ${i < result.items.length - 1 ? 'border-b border-gray-100' : ''}`}>
                    <View className="flex-row items-center gap-3">
                      <View className="size-10 rounded-lg bg-black items-center justify-center">
                        <MaterialIcons name={item.icon as any} size={20} color="white" />
                      </View>
                      <View>
                        <Typography className="font-bold text-sm">{item.name}</Typography>
                        <Typography variant="caption">{item.serving}</Typography>
                      </View>
                    </View>
                    <View className="items-end">
                      <Typography className="font-bold text-sm">{item.cal}</Typography>
                      <Typography className="text-gray-700 text-xs font-medium">{item.macro}</Typography>
                    </View>
                  </View>
                ))}
                <TouchableOpacity className="p-3 items-center flex-row justify-center gap-2">
                  <MaterialIcons name="add-circle" size={18} color="#dc2626" />
                  <Typography className="text-primary font-bold text-sm">Add Missing Item</Typography>
                </TouchableOpacity>
              </Card>
            </View>

            <Typography variant="h3" className="px-5 pt-6 pb-2">Total Macros</Typography>
            <View className="flex-row gap-3 px-4 mb-32">
              {[
                { label: 'Protein', value: '35g', color: 'bg-blue-600', textColor: 'text-blue-600', icon: 'fitness-center' },
                { label: 'Carbs', value: '60g', color: 'bg-orange-600', textColor: 'text-orange-600', icon: 'grain' },
                { label: 'Fats', value: '12g', color: 'bg-purple-600', textColor: 'text-purple-600', icon: 'water-drop' },
              ].map((macro, i) => (
                <Card key={i} className="flex-1 p-4 border-gray-100 items-start">
                  <View className="flex-row items-center gap-1.5 mb-1">
                    <MaterialIcons name={macro.icon as any} size={14} color={macro.textColor.replace('text-', '')} />
                    <Typography className={`text-[8px] font-bold uppercase ${macro.textColor}`}>{macro.label}</Typography>
                  </View>
                  <Typography variant="h2" className="text-xl">{macro.value}</Typography>
                  <View className="w-full h-1.5 bg-gray-100 rounded-full mt-2">
                    <View className={`h-full rounded-full ${macro.color}`} style={{ width: '45%' }} />
                  </View>
                </Card>
              ))}
            </View>
          </>
        )}
      </ScrollView>

      {!analyzing && result && (
        <View className="absolute bottom-0 left-0 right-0 p-4 bg-white/90">
          <Button
            label={`Save to Log • ${result.totalCalories} kcal`}
            className="h-14"
            icon={<MaterialIcons name="check" size={24} color="white" />}
            onPress={() => router.replace('/activity-hub')}
          />
        </View>
      )}
    </View>
  );
}
