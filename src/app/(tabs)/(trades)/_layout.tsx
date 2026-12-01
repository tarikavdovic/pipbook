import { Spacing } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";
import { SymbolView } from "expo-symbols";
import { Link, Stack } from "expo-router";
import { Pressable, StyleSheet } from "react-native";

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
          headerLeft: () => (
            // asChild: Link passes its navigation to the Pressable inside it.
            <Link href="/about" asChild>
              <Pressable
                hitSlop={Spacing.sm} // touch area a bit bigger than the button
                accessibilityRole="button"
                accessibilityLabel="About Pipbook"
                style={({ pressed }) => [
                  styles.iconButton,
                  pressed && styles.pressed,
                ]}
              >
                {/* SF Symbol on iOS, Material Symbol on Android and web */}
                <SymbolView
                  name={{ ios: "info.circle", android: "info", web: "info" }}
                  size={26}
                  tintColor={theme.text} // readable in light, dark and on iOS glass
                />
              </Pressable>
            </Link>
          ),
          headerRight: () => (
            // Opens the New trade modal over the tabs.
            <Link href="/new-trade" asChild>
              <Pressable
                hitSlop={Spacing.sm}
                accessibilityRole="button"
                accessibilityLabel="Add trade"
                style={({ pressed }) => [
                  styles.iconButton,
                  pressed && styles.pressed,
                ]}
              >
                <SymbolView
                  name={{ ios: "plus", android: "add", web: "add" }}
                  size={26}
                  tintColor={theme.text}
                />
              </Pressable>
            </Link>
          ),
        }}
      />
      {/* The real title is set inside the screen once the trade is loaded. */}
      <Stack.Screen name="trade/[id]" options={{ title: "" }} />
    </Stack>
  );
}

const styles = StyleSheet.create({
  // At least 44x44, the minimum comfortable touch size; icon in the middle.
  iconButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.6 },
});
