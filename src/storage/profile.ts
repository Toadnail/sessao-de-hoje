import AsyncStorage from "@react-native-async-storage/async-storage";

const PROFILE_KEY = "PROFILE_KEY";

export const saveProfile = async (profile: any) => {
    await AsyncStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(profile)
    );
};

export const getProfile = async () => {
    const stored = await AsyncStorage.getItem(PROFILE_KEY);

    if (!stored) {
        return {
            platforms: [],
            genres: []
        };
    }

    return JSON.parse(stored);
};