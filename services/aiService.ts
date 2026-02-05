export interface MealItem {
  name: string;
  serving: string;
  cal: string;
  macro: string;
  icon: string;
}

export interface AnalysisResult {
  items: MealItem[];
  summary: string;
  totalCalories: number;
}

export const analyzeMealImage = async (imageUri: string): Promise<AnalysisResult> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 2500));

  // In a real app, we would send the image to a GenAI endpoint (e.g. GPT-4o-mini with Vision)
  // For this demo, we return a mock response that varies slightly
  return {
    items: [
      { name: 'Grilled Chicken', serving: '150g', cal: '240 kcal', macro: '46g Protein', icon: 'egg-alt' },
      { name: 'Sweet Potato', serving: '1 medium', cal: '110 kcal', macro: '26g Carbs', icon: 'nutrition' },
      { name: 'Asparagus', serving: '8 spears', cal: '20 kcal', macro: '2g Protein', icon: 'nutrition' },
    ],
    summary: "This is a fantastic recovery meal. High quality protein from the chicken will support muscle repair, and the sweet potato provides low-glycemic carbs for sustained energy without a sugar spike. You're hitting your micros with the asparagus as well!",
    totalCalories: 370
  };
};
