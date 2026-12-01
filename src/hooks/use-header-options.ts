import { useTheme } from "@/hooks/use-theme";

// Header options shared by every Stack (root, Trades tab and Stats tab),
// so all headers look the same in light and dark mode.
export function useHeaderOptions() {
  const theme = useTheme();

  return {
    headerStyle: { backgroundColor: theme.card },
    headerTintColor: theme.text, // title and back button colour
    headerShadowVisible: false, // no line under the header
    headerBackButtonDisplayMode: "minimal", // back arrow only, no text
    // Screen background, so there is no white flash in dark mode.
    contentStyle: { backgroundColor: theme.background },
  } as const; // keeps "minimal" as the exact value the Stack expects, not any string
}
