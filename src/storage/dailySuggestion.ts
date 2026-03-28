import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "DAILY_SUGGESTION";

export interface CategoryData {
    data: any;
    excludedIds: number[];
}

export type DailyStorage = {
    date: string;
    usedIds: number[];
    categories: {
        [key: string]: {
            suggestions: any[];
            currentIndex: number;
            excludedIds: number[];
        };
    };
};

export const saveDailySuggestion = async (data: DailyStorage) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getDailySuggestion = async (): Promise<DailyStorage | null> => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
};

export const clearDailySuggestion = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
};