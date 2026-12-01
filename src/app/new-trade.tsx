import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Opens as a modal over the tabs. The form comes in Week 9.
export default function NewTradeScreen() {
  const theme = useTheme();
  const router = useRouter();

  // Opened from the app: go back. Opened directly by address (nothing
  // behind it): replace this screen with the list.
  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable
              onPress={close}
              hitSlop={Spacing.sm}
              accessibilityRole="button"
            >
              <Text style={[styles.headerButton, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
          headerRight: () => (
            <Pressable
              onPress={close}
              hitSlop={Spacing.sm}
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.headerButton,
                  styles.done,
                  { color: theme.primary },
                ]}
              >
                Done
              </Text>
            </Pressable>
          ),
        }}
      />

      <Text style={[styles.title, { color: theme.text }]}>New trade</Text>
      <Text style={[styles.message, { color: theme.muted }]}>
        The form to add a trade comes in Week 9.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    padding: Spacing.lg,
  },
  title: { fontSize: FontSize.title, fontWeight: "bold", textAlign: "center" },
  message: { fontSize: FontSize.body, textAlign: "center" },
  headerButton: { fontSize: FontSize.body },
  done: { fontWeight: "bold" },
});
