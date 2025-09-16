import { Button } from "@/components/button";
import { SettingOptionRadio } from "@/components/setting-option-radio";
import { ThemeColor } from "@/components/theme-color";
import { useStore } from "@/stores";
import { router } from "expo-router";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import {
  StyleSheet,
  UnistylesRuntime,
  useUnistyles,
} from "react-native-unistyles";

export default function SettingsThemeScreen() {
  const { rt } = useUnistyles();
  const { setPreferredTheme, preferredTheme } = useStore();
  const [selectedTheme, setSelectedTheme] = React.useState<
    "light" | "dark" | "system"
  >(preferredTheme);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>{preferredTheme}</Text>
      <SettingOptionRadio
        label="System"
        isSelected={rt.hasAdaptiveThemes}
        onPress={() => {
          if (rt.hasAdaptiveThemes) {
            return;
          }
          setSelectedTheme("system");
          UnistylesRuntime.setAdaptiveThemes(true);
        }}
      />
      <SettingOptionRadio
        label="User"
        isSelected={!rt.hasAdaptiveThemes}
        onPress={() => {
          if (rt.hasAdaptiveThemes) {
            UnistylesRuntime.setAdaptiveThemes(false);
          }
        }}
      />

      {!rt.hasAdaptiveThemes && (
        <View style={styles.row}>
          <ThemeColor
            label="light"
            onPress={() => {
              UnistylesRuntime.setTheme("light");
              setSelectedTheme("light");
            }}
          />
          <ThemeColor
            label="dark"
            onPress={() => {
              UnistylesRuntime.setTheme("dark");
              setSelectedTheme("dark");
            }}
          />
        </View>
      )}

      <View style={styles.buttonContainer}>
        <Button
          label="Save"
          onPress={() => {
            setPreferredTheme(selectedTheme);
            router.back();
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    flex: 1,
    gap: theme.gap(2),
    paddingTop: theme.gap(2),
    paddingHorizontal: theme.gap(2),
  },
  row: {
    justifyContent: "center",
    flexDirection: "row",
    gap: theme.gap(2),
  },
  buttonContainer: {
    marginBottom: rt.insets.bottom,
  },
}));
