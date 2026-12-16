import AsyncStorage from '@react-native-async-storage/async-storage';

export type Setting = {
  key: string;
  defaultValue: string;
};

export const completedOnboardingSetting: Setting = {
  key: "settings.completedOnboarding",
  defaultValue: "false"
};

export const getSettingValue = async (setting: Setting): Promise<string> => {
  try {
    const value = await AsyncStorage.getItem(setting.key);
    return value ?? setting.defaultValue;
  } catch {
    return setting.defaultValue;
  }
};

export const setSettingValue = async (setting: Setting, value: string) => {
  try {
    await AsyncStorage.setItem(setting.key, value);
  } catch {
    console.error(":(");
  }
};