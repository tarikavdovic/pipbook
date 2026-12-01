import { FontSize, Spacing } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";
import { Link, Stack } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

// When /trade/4 is opened directly, the list is placed underneath it,
// so the back button goes to the list instead of leaving the app.
export const unstable_settings = {
  initialRouteName: "index",
};

// The Stack inside the Trades tab: the list, and the details on top of it.
export default function TradesLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "My trades",
          headerRight: () => (
            <View style={styles.headerLinks}>
              {/* asChild: Link passes its navigation to the Pressable inside it. */}
              <Link href="/about" asChild>
                <Pressable
                  // makes the touch area bigger than the text
                  hitSlop={Spacing.sm}
                  accessibilityRole="link"
                >
                  <Text style={[styles.headerLink, { color: theme.primary }]}>
                    About
                  </Text>
                </Pressable>
              </Link>
              {/* Opens the New trade modal over the tabs. */}
              <Link href="/new-trade" asChild>
                <Pressable hitSlop={Spacing.sm} accessibilityRole="link">
                  <Text style={[styles.headerLink, { color: theme.primary }]}>
                    Add
                  </Text>
                </Pressable>
              </Link>
            </View>
          ),
        }}
      />
      {/* The real title is set inside the screen once the trade is loaded. */}
      <Stack.Screen name="trade/[id]" options={{ title: "" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  headerLinks: { flexDirection: "row", gap: Spacing.md },
  headerLink: { fontSize: FontSize.body, fontWeight: "600" },
});
